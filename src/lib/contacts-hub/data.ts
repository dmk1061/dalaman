// SOURCE [01.12.2026]: Официальные источники экстренных служб, дежурных аптек и госорганов Турции: Палата фармацевтов Муглы (URL: https://www.muglaeo.org.tr/nobetci-eczaneler/), Миграционная служба e-İkamet (URL: https://e-ikamet.goc.gov.tr/), шаттлы Havaş (URL: https://havas.net/) и Muttaş (URL: https://muttas.com.tr/), Музейная карта Турции (URL: https://muze.gov.tr/).

import {
  ConsulateEntry,
  ContactsFaq,
  EmergencyLineItem,
  EssentialAppItem,
  LocaleCode,
  OfficialPortalItem,
  PharmacyDistrictItem,
} from './types';

export function resolveContactsLocale(raw?: string): LocaleCode {
  if (raw === 'ru' || raw === 'en' || raw === 'de' || raw === 'tr') {
    return raw;
  }
  return 'en';
}

export const EMERGENCY_LINES: EmergencyLineItem[] = [
  {
    id: '112',
    shortNumber: '112',
    intlDial: '112',
    telHref: 'tel:112',
    highlight: 'rose',
    badge: {
      ru: 'ЕДИНЫЙ НОМЕР 24/7',
      en: 'UNIFIED 24/7 EMERGENCY',
      de: 'EINHEITLICHER NOTRUF 24/7',
      tr: 'TEK ACİL ÇAĞRI 7/24',
    },
    title: {
      ru: 'Единый центр экстренной помощи (Acil Çağrı Merkezi)',
      en: 'Unified Emergency Dispatch (Acil Çağrı Merkezi)',
      de: 'Zentraler Notruf (Acil Çağrı Merkezi)',
      tr: '112 Acil Çağrı Merkezi',
    },
    description: {
      ru: 'Объединяет скорую помощь, городскую полицию, сельскую жандармерию (Jandarma на трассах, в деревнях и бухтах), пожарных, береговую охрану и горно-лесное спасение AFAD. Старые номера 155, 110 и 156 переадресуются сюда, но 112 отвечает быстрее.',
      en: 'One free call connects ambulance, city police, rural Jandarma (highways, beaches, villages), fire brigade, Coast Guard, and AFAD mountain/forest rescue. Legacy codes (155, 110, 156) forward here automatically, but dialing 112 direct saves seconds.',
      de: 'Ein kostenloser Anruf bündelt Notarzt/Rettungsdienst, Stadtpolizei, ländliche Gendarmerie (Jandarma), Feuerwehr, Küstenwache sowie AFAD Berg- und Waldrettung.',
      tr: 'Ambulans, Polis, Jandarma (kırsal, koylar ve D400), İtfaiye, Sahil Güvenlik ve AFAD arama kurtarma tek numarada toplanır. Tüm hatlardan ücretsizdir.',
    },
    languages: {
      ru: 'TR / EN / часто перевод на RU-оператора в Мугле и Анталье',
      en: 'TR / EN dispatchers in Muğla & Antalya provinces',
      de: 'TR / EN / oft Weiterleitung auf Deutsch in Muğla & Antalya',
      tr: 'TR / Muğla ve Antalya merkezlerinde yabancı dil desteği',
    },
  },
  {
    id: 'alo-176',
    shortNumber: 'Alo 176',
    intlDial: '+90 312 176 11 22',
    telHref: 'tel:+903121761122',
    highlight: 'cyan',
    badge: {
      ru: 'МИНТУРИЗМ 24/7',
      en: 'MINISTRY OF TOURISM',
      de: 'TOURISMUS-HOTLINE',
      tr: 'KÜLTÜR VE TURİZM BAKANLIĞI',
    },
    title: {
      ru: 'Горячая линия по туризму и жалобам (Alo 176)',
      en: 'Ministry of Tourism Helpline & Complaints (Alo 176)',
      de: 'Tourismus-Hotline des Ministeriums (Alo 176)',
      tr: 'Alo 176 Turizm Danışma ve Şikâyet Hattı',
    },
    description: {
      ru: 'Официальный приём жалоб на нелицензированных гидов, обман со счетами в отелях/ресторанах, завышение цен в такси, а также справки по часам работы музеев и руин.',
      en: '24/7 official Ministry desk for logging formal complaints over hotel/restaurant billing fraud, unlicensed operators, or overcharging, plus museum schedules.',
      de: 'Offizielle 24h-Beratung zu Museen und direkte Beschwerdestelle gegen Hotels, überhöhte Taxitarife oder unlizenzierte Tourenanbieter.',
      tr: 'Müzeler ve ören yerleri hakkında bilgi almak ya da konaklama, acente, hanutçu ve fahiş fiyat ihlallerini resmî olarak bildirmek için 7/24 aktiftir.',
    },
    languages: {
      ru: 'Русский, английский, немецкий, турецкий',
      en: 'English, German, Russian & Turkish',
      de: 'Deutsch, Englisch, Russisch & Türkisch',
      tr: 'Türkçe, İngilizce, Almanca ve Rusça',
    },
  },
  {
    id: 'yimer-157',
    shortNumber: 'YİMER 157',
    intlDial: '+90 312 157 11 22',
    telHref: 'tel:+903121571122',
    highlight: 'amber',
    badge: {
      ru: 'МИГРАЦИЯ И СПАСЕНИЕ',
      en: 'FOREIGNERS & RESCUE',
      de: 'AUSLÄNDERHILFE 24/7',
      tr: 'YABANCILAR İLETİŞİM MERKEZİ',
    },
    title: {
      ru: 'Центр помощи иностранцам (YİMER 157 — Göç İdaresi)',
      en: 'Foreigners Communication Center (YİMER 157)',
      de: 'Kommunikationszentrum für Ausländer (YİMER 157)',
      tr: 'YİMER 157 — Göç İdaresi Danışma Hattı',
    },
    description: {
      ru: 'Круглосуточная служба Управления по делам миграции: вопросы по визам, продлению ВНЖ (İkamet), а кнопка «1» в голосовом меню — экстренное спасение иностранцев (в том числе на воде).',
      en: '24/7 Directorate of Migration Management helpline covering visa windows and İkamet permits, plus an urgent distress option (press 1) for emergencies including maritime rescue.',
      de: '24h-Hotline der Migrationsbehörde zu Visa und Aufenthaltstiteln (İkamet) sowie Notfalltaste „1“ bei akuten Gefahrenlagen einschließlich Seenot.',
      tr: 'Yabancı uyruklu misafirler ve aileler için vize, ikamet izni ve acil yardım konularında 7/24 çok dilli resmî Göç İdaresi destek hattı.',
    },
    languages: {
      ru: 'RU / EN / DE / TR / AR / FA',
      en: 'EN / DE / RU / TR / AR / FA',
      de: 'DE / EN / RU / TR / AR / FA',
      tr: 'TR / EN / DE / RU / AR / FA',
    },
  },
  {
    id: 'dlm-info',
    shortNumber: '+90 252 692 12 85',
    intlDial: '+90 252 692 12 85',
    telHref: 'tel:+902526921285',
    highlight: 'slate',
    badge: {
      ru: 'АЭРОПОРТ DALAMAN',
      en: 'DLM AIRPORT DESK',
      de: 'FLUGHAFEN DLM 24H',
      tr: 'DALAMAN HAVALİMANI',
    },
    title: {
      ru: 'Круглосуточная справочная аэропорта DLM (YDA)',
      en: 'Dalaman Airport (DLM) 24/7 Switchboard',
      de: 'Flughafen Dalaman (DLM) 24h-Auskunft',
      tr: 'YDA Dalaman Havalimanı 7/24 Danışma',
    },
    description: {
      ru: 'Потерянный багаж в терминале, проверка стыковок с ночными рейсами, бюро находок (Lost & Found) и информация по терминалам международных и внутренних вылетов.',
      en: 'Direct airport switchboard for baggage inquiries, terminal Lost & Found, delayed flight arrivals, and domestic/international terminal guidance.',
      de: 'Direktnummer für Gepäckverlust am Terminal, Fundbüro (Lost & Found), verspätete Ankünfte sowie Terminal-Auskünfte.',
      tr: 'Kayıp eşya, bagaj işlemleri, rötarlı uçuşlar ve iç/dış hatlar terminal yönlendirmeleri için 24 saat ulaşılabilir havalimanı santrali.',
    },
    languages: {
      ru: 'TR / EN',
      en: 'TR / EN',
      de: 'TR / EN',
      tr: 'TR / EN',
    },
  },
];

const E_DEVLET_PHARMACY_URL =
  'https://www.turkiye.gov.tr/saglik-titck-nobetci-eczane-arama';

export const PHARMACY_DISTRICTS: PharmacyDistrictItem[] = [
  {
    id: 'dalaman',
    cityName: {
      ru: 'Даламан',
      en: 'Dalaman',
      de: 'Dalaman',
      tr: 'Dalaman',
    },
    province: 'mugla',
    provinceLabel: {
      ru: 'Провинция Мугла',
      en: 'Muğla Province',
      de: 'Provinz Muğla',
      tr: 'Muğla İli',
    },
    primaryUrl: 'https://www.muglaeo.org.tr/nobetci-eczaneler/',
    primaryLabel: {
      ru: 'Muğla Eczacı Odası (выбрать Dalaman)',
      en: 'Muğla Pharmacists (select Dalaman)',
      de: 'Apothekerkammer Muğla (Dalaman)',
      tr: 'Muğla Eczacı Odası (Dalaman)',
    },
    eDevletUrl: E_DEVLET_PHARMACY_URL,
    localNote: {
      ru: 'Дежурные аптеки города Даламан расположены вдоль центральной улицы Atatürk Cd. и у госпиталя; от аэропорта DLM на такси 8–10 минут.',
      en: 'Dalaman duty pharmacies cluster around central Atatürk Cd. and near the state hospital — roughly 8–10 minutes by cab from DLM Terminal.',
      de: 'Die Notdienstapotheken in Dalaman liegen meist an der zentralen Atatürk Cd. bzw. nahe dem Krankenhaus (ca. 8–10 Min. ab Terminal DLM).',
      tr: 'Dalaman nöbetçi eczaneleri ağırlıklı olarak Atatürk Cd. ve Devlet Hastanesi çevresindedir (DLM terminaline araçla 8–10 dk).',
    },
  },
  {
    id: 'fethiye',
    cityName: {
      ru: 'Фетхие / Олюдениз',
      en: 'Fethiye / Ölüdeniz',
      de: 'Fethiye / Ölüdeniz',
      tr: 'Fethiye / Ölüdeniz',
    },
    province: 'mugla',
    provinceLabel: {
      ru: 'Провинция Мугла',
      en: 'Muğla Province',
      de: 'Provinz Muğla',
      tr: 'Muğla İli',
    },
    primaryUrl: 'https://www.muglaeo.org.tr/nobetci-eczaneler/',
    primaryLabel: {
      ru: 'Muğla Eczacı Odası (Fethiye)',
      en: 'Muğla Pharmacists (Fethiye)',
      de: 'Apothekerkammer Muğla (Fethiye)',
      tr: 'Muğla Eczacı Odası (Fethiye)',
    },
    eDevletUrl: E_DEVLET_PHARMACY_URL,
    localNote: {
      ru: 'В Фетхие обычно дежурят сразу несколько аптек (центр, Чалыш и Хисароню/Оваджык) — проверьте в списке именно ближайший микрорайон.',
      en: 'Fethiye normally assigns multiple rotating branches across Town Center, Çalış, and Hisarönü/Ovacık — check which zone matches your hotel.',
      de: 'In Fethiye haben oft mehrere Bezirke parallel Notdienst (Zentrum, Çalış, Hisarönü/Ovacık) — wählen Sie die nächstgelegene Zone.',
      tr: 'Fethiye merkez, Çalış ve Hisarönü/Ovacık bölgeleri için aynı gece birden fazla nöbetçi eczane atanabilir.',
    },
  },
  {
    id: 'ortaca-dalyan',
    cityName: {
      ru: 'Ортаджа / Дальян',
      en: 'Ortaca / Dalyan',
      de: 'Ortaca / Dalyan',
      tr: 'Ortaca / Dalyan',
    },
    province: 'mugla',
    provinceLabel: {
      ru: 'Провинция Мугла',
      en: 'Muğla Province',
      de: 'Provinz Muğla',
      tr: 'Muğla İli',
    },
    primaryUrl: 'https://www.muglaeo.org.tr/nobetci-eczaneler/',
    primaryLabel: {
      ru: 'Muğla Eczacı Odası (Ortaca / Dalyan)',
      en: 'Muğla Pharmacists (Ortaca / Dalyan)',
      de: 'Apothekerkammer Muğla (Ortaca / Dalyan)',
      tr: 'Muğla Eczacı Odası (Ortaca)',
    },
    eDevletUrl: E_DEVLET_PHARMACY_URL,
    localNote: {
      ru: 'Административно Дальян относится к району Ортаджа (Ortaca). Ночью в самом Дальяне дежурит 1 аптека либо ближайшая в Ортадже (12 км).',
      en: 'Dalyan falls administratively under Ortaca district. Overnight coverage alternates between Dalyan village and Ortaca center (12 km inland).',
      de: 'Dalyan gehört zum Landkreis Ortaca. Der Nachtdienst wechselt zwischen Dalyan und dem nahen Zentrum von Ortaca (ca. 12 km).',
      tr: 'Dalyan idari olarak Ortaca ilçesine bağlıdır; gece nöbeti Dalyan merkezi veya 12 km mesafedeki Ortaca ilçe merkezinde olur.',
    },
  },
  {
    id: 'marmaris',
    cityName: {
      ru: 'Мармарис / Ичмелер',
      en: 'Marmaris / İçmeler',
      de: 'Marmaris / İçmeler',
      tr: 'Marmaris / İçmeler',
    },
    province: 'mugla',
    provinceLabel: {
      ru: 'Провинция Мугла',
      en: 'Muğla Province',
      de: 'Provinz Muğla',
      tr: 'Muğla İli',
    },
    primaryUrl: 'https://www.muglaeo.org.tr/nobetci-eczaneler/',
    primaryLabel: {
      ru: 'Muğla Eczacı Odası (Marmaris)',
      en: 'Muğla Pharmacists (Marmaris)',
      de: 'Apothekerkammer Muğla (Marmaris)',
      tr: 'Muğla Eczacı Odası (Marmaris)',
    },
    eDevletUrl: E_DEVLET_PHARMACY_URL,
    localNote: {
      ru: 'Отдельные дежурные графики для центра Мармариса, Армуталана и посёлка Ичмелер (и удалённых бухт Селимие / Бозбурун).',
      en: 'Separate night slots cover Marmaris Center, Armutalan, İçmeler, and rural Bozburun Peninsula villages.',
      de: 'Getrennte Notdienste für Marmaris Zentrum, Armutalan, İçmeler sowie die Dörfer Richtung Bozburun.',
      tr: 'Marmaris merkez, İçmeler ve Bozburun Yarımadası için ayrı nöbet listeleri yayınlanır.',
    },
  },
  {
    id: 'datca',
    cityName: {
      ru: 'Датча',
      en: 'Datça',
      de: 'Datça',
      tr: 'Datça',
    },
    province: 'mugla',
    provinceLabel: {
      ru: 'Провинция Мугла',
      en: 'Muğla Province',
      de: 'Provinz Muğla',
      tr: 'Muğla İli',
    },
    primaryUrl: 'https://www.muglaeo.org.tr/nobetci-eczaneler/',
    primaryLabel: {
      ru: 'Muğla Eczacı Odası (Datça)',
      en: 'Muğla Pharmacists (Datça)',
      de: 'Apothekerkammer Muğla (Datça)',
      tr: 'Muğla Eczacı Odası (Datça)',
    },
    eDevletUrl: E_DEVLET_PHARMACY_URL,
    localNote: {
      ru: 'На всём полуострове Датча ночью открыта 1 дежурная аптека в городе Искеле/Датча. Если вы в Паламутбюкю, добираться на авто ~25 мин.',
      en: 'Usually one duty pharmacy serves the entire Datça Peninsula from Datça town center (~25 min drive from Palamutbükü).',
      de: 'Auf der gesamten Halbinsel Datça übernimmt nachts meist eine Apotheke im Hauptort Datça (~25 Min. ab Palamutbükü).',
      tr: 'Tüm Datça Yarımadası için gece tek nöbetçi eczane ilçe merkezinde açık olur (Palamutbükü’nden araçla ~25 dk).',
    },
  },
  {
    id: 'koycegiz',
    cityName: {
      ru: 'Кёйджегиз',
      en: 'Köyceğiz',
      de: 'Köyceğiz',
      tr: 'Köyceğiz',
    },
    province: 'mugla',
    provinceLabel: {
      ru: 'Провинция Мугла',
      en: 'Muğla Province',
      de: 'Provinz Muğla',
      tr: 'Muğla İli',
    },
    primaryUrl: 'https://www.muglaeo.org.tr/nobetci-eczaneler/',
    primaryLabel: {
      ru: 'Muğla Eczacı Odası (Köyceğiz)',
      en: 'Muğla Pharmacists (Köyceğiz)',
      de: 'Apothekerkammer Muğla (Köyceğiz)',
      tr: 'Muğla Eczacı Odası (Köyceğiz)',
    },
    eDevletUrl: E_DEVLET_PHARMACY_URL,
    localNote: {
      ru: 'Ночная аптека всегда дежурит в центре Кёйджегиза рядом с набережной озера и трассой D400.',
      en: 'Overnight coverage sits in Köyceğiz town center close to the lakeside promenade and the D400 junction.',
      de: 'Die Nachtapotheke liegt zentral in Köyceğiz nahe der Seepromenade und der Schnellstraße D400.',
      tr: 'Nöbetçi eczane Köyceğiz merkezinde, göl kordonu veya D400 kavşağı çevresindedir.',
    },
  },
  {
    id: 'kas-kalkan',
    cityName: {
      ru: 'Каш / Калкан',
      en: 'Kaş / Kalkan',
      de: 'Kaş / Kalkan',
      tr: 'Kaş / Kalkan',
    },
    province: 'antalya',
    provinceLabel: {
      ru: 'Провинция Анталья (не Мугла!)',
      en: 'Antalya Province (NOT Muğla!)',
      de: 'Provinz Antalya (NICHT Muğla!)',
      tr: 'Antalya İli (Muğla değil!)',
    },
    primaryUrl: 'https://www.antalyaeo.org.tr',
    primaryLabel: {
      ru: 'Antalya Eczacı Odası (Каш / Калкан)',
      en: 'Antalya Pharmacists (Kaş / Kalkan)',
      de: 'Apothekerkammer Antalya (Kaş)',
      tr: 'Antalya Eczacı Odası (Kaş / Kalkan)',
    },
    eDevletUrl: E_DEVLET_PHARMACY_URL,
    localNote: {
      ru: 'Важная ловушка: географически мы объединяем регион, но административно Каш и Калкан относятся уже к провинции Анталья! В списке Муглы их нет — открывайте реестр Антальи или e-Devlet.',
      en: 'Important border quirk: Kaş and Kalkan sit just east of the provincial line inside Antalya Province! They do NOT appear on muglaeo.org.tr — use Antalya Chamber or e-Devlet.',
      de: 'Wichtige Grenze: Kaş und Kalkan gehören bereits zur Provinz Antalya, nicht mehr zu Muğla. Nutzen Sie daher antalyaeo.org.tr oder e-Devlet.',
      tr: 'Önemli idari ayrım: Kaş ve Kalkan komşu Antalya iline bağlıdır; bu nedenle Muğla listesinde değil Antalya Eczacı Odası veya e-Devlet ekranında yer alır.',
    },
  },
];

export const CONSULATE_ENTRIES: ConsulateEntry[] = [
  // RU region
  {
    id: 'ru-antalya',
    region: 'ru',
    name: {
      ru: 'Генеральное консульство РФ в Анталье',
      en: 'Consulate General of Russia in Antalya',
      de: 'Russisches Generalkonsulat Antalya',
      tr: 'Rusya Federasyonu Antalya Başkonsolosluğu',
    },
    jurisdiction: {
      ru: 'Курирует всё побережье провинций Мугла (Даламан, Фетхие, Мармарис, Датча) и Анталья (Каш, Калкан).',
      en: 'Covers the entire coast across both Muğla (Dalaman, Fethiye, Marmaris) and Antalya (Kaş) provinces.',
      de: 'Zuständig für Muğla (Dalaman, Fethiye, Marmaris) und Antalya (Kaş).',
      tr: 'Muğla (Dalaman, Fethiye, Marmaris) ve Antalya (Kaş) bölgelerinden sorumludur.',
    },
    phones: [
      {
        label: { ru: 'Приёмная / консульский отдел', en: 'Main desk', de: 'Konsulat', tr: 'Santral' },
        display: '+90 242 248 32 02',
        telHref: 'tel:+902422483202',
      },
    ],
    addressOrEmail: {
      ru: 'Çağlayan Mah., 2011 Sok., No:10, Muratpaşa / Antalya · ruskonsant@yandex.ru',
      en: 'Çağlayan Mah., 2011 Sok., No:10, Muratpaşa / Antalya · ruskonsant@yandex.ru',
      de: 'Çağlayan Mah., 2011 Sok., No:10, Muratpaşa / Antalya · ruskonsant@yandex.ru',
      tr: 'Çağlayan Mah., 2011 Sok., No:10, Muratpaşa / Antalya · ruskonsant@yandex.ru',
    },
    websiteUrl: 'https://antalya.mid.ru',
    websiteLabel: 'antalya.mid.ru',
    whenToUse: {
      ru: 'Утеря загранпаспорта (оформление СНВ для вылета), нотариальные справки, помощь при госпитализации.',
      en: 'Lost passports (emergency return certificate), notarial deeds, hospitalization assistance.',
      de: 'Passverlust, notarielle Urkunden, Hilfe bei Krankenhausaufenthalten.',
      tr: 'Pasaport kaybı (ülkeye dönüş belgesi), noter işlemleri ve hastane desteği.',
    },
  },
  {
    id: 'ru-ankara',
    region: 'ru',
    name: {
      ru: 'Посольство РФ в Анкаре (экстренный телефон)',
      en: 'Embassy of Russia in Ankara (24/7 Emergency)',
      de: 'Russische Botschaft Ankara (24h-Notfall)',
      tr: 'Rusya Büyükelçiliği Ankara (Acil Hat)',
    },
    jurisdiction: {
      ru: 'Вся территория Турции — только для экстренных случаев вне рабочего времени.',
      en: 'Nationwide Turkey — strictly for urgent after-hours life/safety distress.',
      de: 'Landesweit Türkei — ausschließlich für akute Notfälle außerhalb der Dienstzeiten.',
      tr: 'Tüm Türkiye — mesai dışı acil durumlar için.',
    },
    phones: [
      {
        label: { ru: 'Круглосуточный дежурный', en: '24/7 Duty officer', de: '24h Bereitschaft', tr: '7/24 Nöbetçi Hat' },
        display: '+90 312 439 21 22',
        telHref: 'tel:+903124392122',
      },
    ],
    whenToUse: {
      ru: 'Тяжёлое ДТП, задержание, угроза жизни граждан РФ в нерабочее время.',
      en: 'Severe accidents, arrest, or immediate threats to Russian citizens outside office hours.',
      de: 'Schwere Unfälle, Haft oder Lebensgefahr außerhalb der Öffnungszeiten.',
      tr: 'Ağır kaza, gözaltı veya hayati tehlike durumları.',
    },
  },

  // DACH region
  {
    id: 'de-izmir',
    region: 'dach',
    name: {
      ru: 'Генконсульство Германии в Измире (для Муглы)',
      en: 'German Consulate General Izmir (for Muğla)',
      de: 'Deutsches Generalkonsulat Izmir (Provinz Muğla)',
      tr: 'Almanya İzmir Başkonsolosluğu (Muğla)',
    },
    jurisdiction: {
      ru: 'Отвечает за всю провинцию Мугла: Даламан, Фетхие, Мармарис, Гёчек и Датча.',
      en: 'Covers Muğla Province including Dalaman, Fethiye, Marmaris, Göcek, and Datça.',
      de: 'Amtsbezirk Muğla: Dalaman, Fethiye, Ölüdeniz, Marmaris, Göcek und Datça.',
      tr: 'Dalaman, Fethiye, Marmaris ve Datça dâhil Muğla ilinden sorumludur.',
    },
    phones: [
      {
        label: { ru: 'Телефон в Измире', en: 'Izmir Desk', de: 'Tel. Izmir', tr: 'İzmir Santral' },
        display: '+90 232 488 88 88',
        telHref: 'tel:+902324888888',
      },
    ],
    websiteUrl: 'https://tuerkei.diplo.de',
    websiteLabel: 'tuerkei.diplo.de',
    whenToUse: {
      ru: 'Потеря немецкого паспорта/ID, выдача временного проездного документа, консульская помощь.',
      en: 'Lost German passport/ID, emergency travel documents, consular aid.',
      de: 'Passverlust, Reiseausweis zur Rückkehr, konsularische Notfälle in Muğla.',
      tr: 'Alman pasaport/kimlik kaybı ve konsolosluk desteği.',
    },
  },
  {
    id: 'de-antalya-24',
    region: 'dach',
    name: {
      ru: 'Консульство Германии в Анталье и дежурная линия 24/7',
      en: 'German Consulate Antalya & 24/7 Emergency Duty',
      de: 'Deutsches Konsulat Antalya & 24h-Bereitschaftsdienst',
      tr: 'Almanya Antalya Konsolosluğu ve 7/24 Acil Hat',
    },
    jurisdiction: {
      ru: 'Консульство в Анталье курирует Каш и Калкан; мобильный дежурный номер 24/7 — по всей стране.',
      en: 'Antalya Consulate covers Kaş & Kalkan; the 24/7 duty mobile operates nationwide.',
      de: 'Konsulat Antalya für Kaş & Kalkan; die Bereitschaftsnummer gilt für akute Notfälle nach Dienstschluss.',
      tr: 'Antalya Konsolosluğu Kaş ve Kalkan’a bakar; acil hat mesai dışı tüm ülkede geçerlidir.',
    },
    phones: [
      {
        label: { ru: 'Консульство Анталья', en: 'Antalya Consulate', de: 'Konsulat Antalya', tr: 'Antalya Konsolosluğu' },
        display: '+90 242 314 11 01',
        telHref: 'tel:+902423141101',
      },
      {
        label: { ru: 'Дежурный 24/7', en: '24/7 Emergency Mobile', de: 'Notfall-Handy 24/7', tr: '7/24 Acil Mobil' },
        display: '+90 532 111 91 05',
        telHref: 'tel:+905321119105',
      },
    ],
    websiteUrl: 'https://tuerkei.diplo.de',
    websiteLabel: 'tuerkei.diplo.de',
    whenToUse: {
      ru: 'Срочные ситуации граждан ФРГ в нерабочее время (ДТП, госпитализация, задержание) и помощь в районе Каша.',
      en: 'Acute out-of-hours emergencies for German citizens & consular coverage in Kaş.',
      de: 'Akute Notfälle außerhalb der Dienstzeiten (Unfall, Haft) sowie Zuständigkeit für Kaş & Kalkan.',
      tr: 'Acil kaza, hastane ve gözaltı durumları ile Kaş/Kalkan bölgesi.',
    },
  },
  {
    id: 'at-ch-ankara',
    region: 'dach',
    name: {
      ru: 'Посольства Австрии и Швейцарии (Анкара)',
      en: 'Embassies of Austria & Switzerland (Ankara)',
      de: 'Botschaften Österreich (BMEIA) & Schweiz (EDA)',
      tr: 'Avusturya ve İsviçre Büyükelçilikleri (Ankara)',
    },
    jurisdiction: {
      ru: 'Оформление экстренных документов и регистрация путешественников для граждан Австрии и Швейцарии.',
      en: 'Emergency travel papers and consular assistance for Austrian and Swiss nationals.',
      de: 'Konsularische Notfallhilfe, Passersatz & Reiseregistrierung für Österreicher und Schweizer.',
      tr: 'Avusturya ve İsviçre vatandaşları için acil konsolosluk ve geçici pasaport desteği.',
    },
    phones: [
      {
        label: { ru: 'Посольство Германии Анкара (справка)', en: 'German Embassy Ankara', de: 'Deutsche Botschaft Ankara', tr: 'Almanya Ankara Büyükelçiliği' },
        display: '+90 312 455 51 00',
        telHref: 'tel:+903124555100',
      },
    ],
    addressOrEmail: {
      ru: 'Австрия: bmeia.gv.at · Швейцария: eda.admin.ch',
      en: 'Austria: https://www.bmeia.gv.at · Switzerland: https://www.eda.admin.ch',
      de: 'AT: bmeia.gv.at · CH: eda.admin.ch',
      tr: 'AT: bmeia.gv.at · CH: eda.admin.ch',
    },
    websiteUrl: 'https://www.bmeia.gv.at',
    websiteLabel: 'bmeia.gv.at',
    whenToUse: {
      ru: 'Утеря документов или чрезвычайные происшествия для граждан DACH.',
      en: 'Document replacement and emergency travel registration for Austrian & Swiss citizens.',
      de: 'Notpass, Krisenvorsorge und konsularische Hilfe für AT/CH-Bürger.',
      tr: 'Belge kaybı ve acil seyahat desteği.',
    },
  },

  // EN / Intl region
  {
    id: 'uk-turkey',
    region: 'en_intl',
    name: {
      ru: 'Посольство Великобритании и почётное консульство в Фетхие',
      en: 'British Embassy & Fethiye Honorary Consulate',
      de: 'Britische Botschaft & Honorarkonsulat Fethiye',
      tr: 'Birleşik Krallık Büyükelçiliği ve Fethiye Fahri Konsolosluğu',
    },
    jurisdiction: {
      ru: 'Почётное консульство прямо в Фетхие + круглосуточная линия FCDO для граждан UK.',
      en: 'Local Fethiye Honorary Consulate plus 24/7 FCDO consular emergency support across Muğla & Antalya.',
      de: 'Honorarkonsulat direkt in Fethiye plus 24/7 FCDO-Hilfe.',
      tr: 'Fethiye’de yerel fahri konsolosluk ve 7/24 acil destek hattı.',
    },
    phones: [
      {
        label: { ru: '24/7 Экстренная линия UK', en: '24/7 UK Emergencies', de: '24/7 Notfall UK', tr: '7/24 Acil Hat' },
        display: '+90 312 455 33 44',
        telHref: 'tel:+903124553344',
      },
      {
        label: { ru: 'Фетхие (Почётное конс.)', en: 'Fethiye Hon. Consulate', de: 'Fethiye Honorarkonsulat', tr: 'Fethiye Fahri Kons.' },
        display: '+90 252 614 45 44',
        telHref: 'tel:+902526144544',
      },
    ],
    websiteUrl: 'https://www.gov.uk/world/turkey',
    websiteLabel: 'gov.uk/world/turkey',
    whenToUse: {
      ru: 'Оформление Emergency Travel Document, помощь при утере паспорта, ДТП или госпитализации граждан UK.',
      en: 'Emergency Travel Documents, lost UK passports, hospitalization, or arrest.',
      de: 'Notdokumente, Passverlust und Hilfe für britische Staatsbürger.',
      tr: 'Acil seyahat belgesi ve Birleşik Krallık vatandaşlarına yardım.',
    },
  },
  {
    id: 'us-turkey',
    region: 'en_intl',
    name: {
      ru: 'Посольство США в Анкаре и консульство в Измире',
      en: 'U.S. Embassy Ankara & Izmir Consular Agency',
      de: 'US-Botschaft Ankara & Konsularagentur Izmir',
      tr: 'ABD Ankara Büyükelçiliği ve İzmir Temsilciliği',
    },
    jurisdiction: {
      ru: 'Курирует побережье Муглы и Антальи, 24/7 дежурная линия для граждан США.',
      en: 'Covers Muğla and Antalya coast through Ankara & the Izmir Consular Agency.',
      de: 'Zuständig für Muğla und Antalya über Ankara bzw. Izmir.',
      tr: 'Muğla ve Antalya kıyıları için konsolosluk desteği sağlar.',
    },
    phones: [
      {
        label: { ru: '24/7 Экстренная линия', en: '24/7 Emergencies', de: '24/7 Notfall', tr: '7/24 Acil Hat' },
        display: '+90 312 455 55 55',
        telHref: 'tel:+903124555555',
      },
      {
        label: { ru: 'Стамбул (Консульство)', en: 'Istanbul Consulate', de: 'Konsulat Istanbul', tr: 'İstanbul Başkonsolosluğu' },
        display: '+90 212 335 90 00',
        telHref: 'tel:+902123359000',
      },
    ],
    websiteUrl: 'https://tr.usembassy.gov',
    websiteLabel: 'tr.usembassy.gov',
    whenToUse: {
      ru: 'Утеря паспорта США, экстренная медицинская или правовая помощь.',
      en: 'Lost US passport, life-or-death emergencies & citizen welfare.',
      de: 'Verlust des US-Passes, medizinische oder rechtliche Notfälle.',
      tr: 'ABD pasaport kaybı ve acil vatandaş desteği.',
    },
  },
  {
    id: 'ca-au-turkey',
    region: 'en_intl',
    name: {
      ru: 'Посольства Канады и Австралии в Анкаре',
      en: 'Embassies of Canada & Australia in Ankara',
      de: 'Botschaften Kanada & Australien (Ankara)',
      tr: 'Kanada ve Avustralya Büyükelçilikleri (Ankara)',
    },
    jurisdiction: {
      ru: 'Прямые телефоны в Анкаре плюс круглосуточные колл-центры в Оттаве и Канберре.',
      en: 'Ankara mission lines backed by 24/7 Ottawa & Canberra emergency watch centers.',
      de: 'Botschaftsleitungen in Ankara mit 24/7-Notfallzentren in Ottawa & Canberra.',
      tr: 'Ankara hatları ile Ottawa ve Canberra 7/24 acil durum merkezleri.',
    },
    phones: [
      {
        label: { ru: 'Канада (Анкара)', en: 'Canada Ankara', de: 'Kanada Ankara', tr: 'Kanada Ankara' },
        display: '+90 312 409 27 00',
        telHref: 'tel:+903124092700',
      },
      {
        label: { ru: 'Канада 24/7 Оттава', en: 'Canada 24/7 Ottawa', de: 'Kanada 24/7 Ottawa', tr: 'Kanada 7/24 Ottawa' },
        display: '+1 613 996 8885',
        telHref: 'tel:+16139968885',
      },
      {
        label: { ru: 'Австралия (Анкара)', en: 'Australia Ankara', de: 'Australien Ankara', tr: 'Avustralya Ankara' },
        display: '+90 312 459 95 00',
        telHref: 'tel:+903124599500',
      },
      {
        label: { ru: 'Австралия 24/7 Канберра', en: 'Australia 24/7 Canberra', de: 'Australien 24/7 Canberra', tr: 'Avustralya 7/24 Canberra' },
        display: '+61 2 6261 3305',
        telHref: 'tel:+61262613305',
      },
    ],
    addressOrEmail: {
      ru: 'CA: SOS@international.gc.ca · AU: consular.ankara@dfat.gov.au',
      en: 'CA: SOS@international.gc.ca · AU: consular.ankara@dfat.gov.au',
      de: 'CA: SOS@international.gc.ca · AU: consular.ankara@dfat.gov.au',
      tr: 'CA: SOS@international.gc.ca · AU: consular.ankara@dfat.gov.au',
    },
    websiteUrl: 'https://travel.gc.ca',
    websiteLabel: 'travel.gc.ca / dfat.gov.au',
    whenToUse: {
      ru: 'Утеря паспортов и экстренная консульская помощь для граждан Канады и Австралии.',
      en: 'Lost passports and 24/7 distress help for Canadian and Australian nationals.',
      de: 'Passverlust und konsularische Notfälle für Kanadier & Australier.',
      tr: 'Kanada ve Avustralya vatandaşları için acil konsolosluk desteği.',
    },
  },

  // TR Local & Inspections
  {
    id: 'tr-tursab',
    region: 'tr_local',
    name: {
      ru: 'TÜRSAB — Проверка лицензии турагентств и аренды вилл',
      en: 'TÜRSAB — Travel Agency & Villa License Verification',
      de: 'TÜRSAB — Lizenzprüfung für Reisebüros & Villen',
      tr: 'TÜRSAB — Acente ve Turizm Belgesi Doğrulama',
    },
    jurisdiction: {
      ru: 'Ассоциация туристических агентств Турции — обязательная проверка QR-кода продавцов экскурсий и вилл.',
      en: 'Association of Turkish Travel Agencies — scan/verify agency license numbers before paying villa or boat deposits.',
      de: 'Verband türkischer Reisebüros — prüfen Sie vor Anzahlungen die offizielle Lizenznummer.',
      tr: 'Türkiye Seyahat Acentaları Birliği — tur, yat veya villa kiralama acentesinin belge ve QR kod doğrulaması.',
    },
    phones: [],
    websiteUrl: 'https://www.tursab.org.tr',
    websiteLabel: 'tursab.org.tr',
    whenToUse: {
      ru: 'Перед оплатой дорогой аренды виллы в Калкане/Фетхие или яхтенного чартера на незнакомом сайте.',
      en: 'Before wiring deposits for holiday villas or yacht charters.',
      de: 'Vor Anzahlungen für Ferienvillen oder Bootscharter.',
      tr: 'Tur veya villa acentesinin yasal yetkisini saniyeler içinde doğrulamak için.',
    },
  },
  {
    id: 'tr-shgm-drone',
    region: 'tr_local',
    name: {
      ru: 'SHGM İHA — Официальная регистрация дронов',
      en: 'SHGM Drone Portal (İHA Kayıt Sistemi)',
      de: 'SHGM Drohnen-Portal (İHA Kayıt)',
      tr: 'SHGM İHA / Drone Kayıt ve İzin Sistemi',
    },
    jurisdiction: {
      ru: 'Гражданская авиация Турции (Sivil Havacılık Genel Müdürlüğü) — карта бесполётных зон (аэропорт DLM, военные бухты, руины).',
      en: 'Turkish Civil Aviation Authority — mandatory registration above 500 g plus airspace restriction maps around DLM.',
      de: 'Zivilluftfahrtbehörde — Pflichtregistrierung ab 500 g sowie Flugverbotszonen rund um DLM & Ruinen.',
      tr: 'Sivil Havacılık Genel Müdürlüğü — 500 g üzeri İHA kaydı, uçuş izni ve Dalaman/ören yeri yasak saha haritaları.',
    },
    phones: [],
    websiteUrl: 'https://iha.shgm.gov.tr',
    websiteLabel: 'iha.shgm.gov.tr',
    whenToUse: {
      ru: 'Планируете съёмку с квадрокоптера >500 г или рядом с античными руинами, Олюденизом и аэропортом.',
      en: 'Before flying any camera drone >500 g or near Ölüdeniz, ruins, or Dalaman airspace.',
      de: 'Vor Drohnenflügen (>500 g) oder nahe antiken Stätten und dem Flughafen Dalaman.',
      tr: '500 g üzeri drone uçuşları ve havalimanı/ören yeri çevresi uçuş izinleri için.',
    },
  },
];

export const OFFICIAL_PORTALS: OfficialPortalItem[] = [
  // Transport
  {
    id: 'yda-dlm',
    category: 'transport',
    name: {
      ru: 'Аэропорт Даламан (YDA Dalaman)',
      en: 'Dalaman Airport (YDA Dalaman)',
      de: 'Flughafen Dalaman (YDA)',
      tr: 'YDA Dalaman Havalimanı',
    },
    domainBadge: 'yda.com.tr',
    url: 'https://www.yda.com.tr/yda-dalaman-havalimani',
    description: {
      ru: 'Онлайн-табло вылетов и прилётов DLM, парковки, залы и официальные контакты терминала.',
      en: 'Live DLM arrival/departure boards, parking rates, and terminal facilities.',
      de: 'Live-Abflug-/Ankunftstafeln DLM, Parktarife und Terminalinfos.',
      tr: 'Canlı uçuş saatleri, otopark bilgileri ve terminal hizmetleri.',
    },
    internalGuideHref: '/articles/airport-dalaman',
    internalGuideLabel: {
      ru: 'Наш гид по аэропорту DLM →',
      en: 'Our DLM Airport guide →',
      de: 'Unser DLM-Guide →',
      tr: 'DLM Havalimanı rehberimiz →',
    },
  },
  {
    id: 'muttas',
    category: 'transport',
    name: {
      ru: 'Шаттлы MUTTAŞ (муниципальные)',
      en: 'MUTTAŞ Municipal Shuttles',
      de: 'MUTTAŞ Flughafen-Shuttles',
      tr: 'MUTTAŞ Belediye Servisleri',
    },
    domainBadge: 'muttas.com.tr',
    url: 'https://muttas.com.tr',
    description: {
      ru: 'Расписание муниципальных шаттлов из аэропорта DLM в Фетхие, Мармарис, Ментеше/Муглу и Датчу (раздел Havalimanı Ulaşım).',
      en: 'Official Muğla municipal bus timetables connecting DLM Airport to Fethiye, Marmaris, and Muğla.',
      de: 'Kommunale Busfahrpläne ab DLM nach Fethiye, Marmaris und Muğla.',
      tr: 'Muğla Büyükşehir Belediyesi DLM havalimanı ve ilçe otobüs saatleri.',
    },
    internalGuideHref: '/articles/transport',
    internalGuideLabel: {
      ru: 'Разбор транспорта и цен →',
      en: 'Transit guide & fares →',
      de: 'Transport & Tarife →',
      tr: 'Bölge ulaşım rehberi →',
    },
  },
  {
    id: 'havas',
    category: 'transport',
    name: {
      ru: 'Шаттлы HAVAŞ (экспресс-линии)',
      en: 'HAVAŞ Airport Express Coaches',
      de: 'HAVAŞ Flughafen-Expressbusse',
      tr: 'HAVAŞ Havalimanı Otobüsleri',
    },
    domainBadge: 'havas.net',
    url: 'https://havas.net',
    description: {
      ru: 'Актуальное время отправления коммерческих шаттлов HAVAŞ под прилёты внутренних рейсов.',
      en: 'Timetables and pick-up zones for HAVAŞ express coaches serving DLM arrivals.',
      de: 'Abfahrtszeiten und Haltepunkte der HAVAŞ-Busse am Terminal.',
      tr: 'Dalaman Havalimanı kalkışlı HAVAŞ sefer saatleri ve güzergâhları.',
    },
    internalGuideHref: '/articles/airport-dalaman',
    internalGuideLabel: {
      ru: 'Схема остановок у DLM →',
      en: 'DLM bus stop map →',
      de: 'Haltestellenplan DLM →',
      tr: 'DLM durak haritası →',
    },
  },
  {
    id: 'obilet',
    category: 'transport',
    name: {
      ru: 'Obilet — единый поиск автобусов',
      en: 'Obilet — Intercity Bus Aggregator',
      de: 'Obilet — Fernbus-Buchung',
      tr: 'Obilet — Tüm Otobüs Biletleri',
    },
    domainBadge: 'obilet.com',
    url: 'https://www.obilet.com',
    description: {
      ru: 'Удобное сравнение всех междугородних рейсов из Ортаджи, Даламана, Фетхие и Мармариса в одном окне (EN/TR/RU).',
      en: 'Compare schedules and seat maps across all intercity bus operators out of Ortaca, Fethiye, and Marmaris.',
      de: 'Vergleich aller Fernbus-Anbieter ab Ortaca, Fethiye und Marmaris inkl. Sitzplan.',
      tr: 'Dalaman, Ortaca, Fethiye ve Marmaris kalkışlı tüm otobüs firmalarını tek ekranda karşılaştırın.',
    },
    internalGuideHref: '/articles/transport',
    internalGuideLabel: {
      ru: 'Маршруты до Анкары и границ →',
      en: 'Intercity routes guide →',
      de: 'Fernbus-Routen →',
      tr: 'Şehirlerarası otobüs rehberi →',
    },
  },
  {
    id: 'pamukkale',
    category: 'transport',
    name: {
      ru: 'Pamukkale Turizm',
      en: 'Pamukkale Turizm Coaches',
      de: 'Pamukkale Turizm Fernbusse',
      tr: 'Pamukkale Turizm',
    },
    domainBadge: 'pamukkale.com.tr',
    url: 'https://www.pamukkale.com.tr',
    description: {
      ru: 'Один из главных перевозчиков по Эгейскому и Средиземноморскому побережью (рейсы в Измир, Анталью, Стамбул).',
      en: 'Major western Turkey coach carrier connecting Fethiye/Marmaris with İzmir, Antalya, and Istanbul.',
      de: 'Großer Fernbusbetreiber entlang der Ägäis und Richtung Izmir, Antalya & Istanbul.',
      tr: 'Ege ve Akdeniz hattının ana otobüs firmalarından biri (İzmir, Antalya, İstanbul).',
    },
  },
  {
    id: 'kamilkoc',
    category: 'transport',
    name: {
      ru: 'Kâmil Koç / FlixBus',
      en: 'Kâmil Koç / FlixBus Turkey',
      de: 'Kâmil Koç / FlixBus Türkei',
      tr: 'Kâmil Koç / FlixBus',
    },
    domainBadge: 'kamilkoc.com.tr',
    url: 'https://www.kamilkoc.com.tr',
    description: {
      ru: 'Крупная сеть междугородних автобусов стандарта FlixBus с поддержкой иностранных банковских карт.',
      en: 'Nationwide coach network integrated with FlixBus and friendly to international bank cards.',
      de: 'Landesweites Fernbusnetz unter dem Dach von FlixBus.',
      tr: 'FlixBus ağına entegre yaygın şehirlerarası otobüs ağı.',
    },
  },

  // Gov
  {
    id: 'e-devlet',
    category: 'gov',
    name: {
      ru: 'Портал госуслуг e-Devlet',
      en: 'e-Devlet National Government Portal',
      de: 'Bürgerportal e-Devlet',
      tr: 'e-Devlet Kapısı',
    },
    domainBadge: 'turkiye.gov.tr',
    url: 'https://www.turkiye.gov.tr',
    description: {
      ru: 'Проверка штрафов, адресов прописки, дежурных аптек, базы животных PETVET и статуса ВНЖ для резидентов.',
      en: 'Official state portal for traffic fines, address proofs, duty pharmacies, PETVET pet registry, and İkamet status.',
      de: 'Zentrales Staatsportal für Bußgelder, Meldeauszüge, Nachtapotheken & PETVET.',
      tr: 'HGS/trafik borçları, adres kaydı, nöbetçi eczane sorgulama, PETVET ve MüzeKart işlemleri.',
    },
    internalGuideHref: '/articles/traveling-with-pets',
    internalGuideLabel: {
      ru: 'Про регистрацию питомцев →',
      en: 'Pet registry guide →',
      de: 'Reisen mit Haustieren →',
      tr: 'Evcil hayvan rehberi →',
    },
  },
  {
    id: 'e-ikamet',
    category: 'gov',
    name: {
      ru: 'Миграционный портал e-İkamet',
      en: 'e-İkamet Official Residency Portal',
      de: 'Offizielles e-İkamet-Portal',
      tr: 'Göç İdaresi e-İkamet',
    },
    domainBadge: 'e-ikamet.goc.gov.tr',
    url: 'https://e-ikamet.goc.gov.tr',
    description: {
      ru: 'Единственный официальный портал (.gov.tr) для подачи и продления ВНЖ в Турции без посредников.',
      en: 'The sole official .gov.tr system for filing or renewing Turkish residency permits without middlemen.',
      de: 'Das einzige offizielle .gov.tr-Portal für Anträge & Verlängerungen der Aufenthaltserlaubnis.',
      tr: 'Aracısız ilk ikamet başvurusu ve uzatma işlemleri için tek resmî adres.',
    },
    internalGuideHref: '/articles/residency-permit',
    internalGuideLabel: {
      ru: 'Гид по ВНЖ 2026 и чеклист →',
      en: '2026 İkamet guide & checklist →',
      de: 'İkamet-Leitfaden 2026 →',
      tr: '2026 İkamet rehberi →',
    },
  },
  {
    id: 'gib-tax',
    category: 'gov',
    name: {
      ru: 'Налоговый портал GİB (онлайн-ИНН)',
      en: 'GİB Digital Tax Office (Online Tax ID)',
      de: 'Finanzportal GİB (Steuernummer)',
      tr: 'GİB Dijital Vergi Dairesi',
    },
    domainBadge: 'ivd.gib.gov.tr',
    url: 'https://ivd.gib.gov.tr',
    description: {
      ru: 'Бесплатное оформление турецкого ИНН (Vergi Numarası) онлайн для счёта в банке и оплаты госпошлин.',
      en: 'Free online Turkish Tax ID (Vergi Numarası) issuance needed for bank accounts, SIM taxes, and deeds.',
      de: 'Kostenlose Online-Beantragung der türkischen Steuernummer für Bankkonten & Gebühren.',
      tr: 'Yabancı misafirler için Potansiyel Vergi Numarası alma ve 1.250 ₺ Yurt Dışı Çıkış Harcı ödeme.',
    },
    internalGuideHref: '/articles/currency-exchange-and-payments',
    internalGuideLabel: {
      ru: 'Валюта, банки и переводы →',
      en: 'Currency & banking guide →',
      de: 'Währung & Konten →',
      tr: 'Döviz ve bankacılık →',
    },
  },
  {
    id: 'yimer-web',
    category: 'gov',
    name: {
      ru: 'Портал помощи иностранцам YİMER',
      en: 'YİMER Official Support Portal',
      de: 'YİMER Informationsportal',
      tr: 'YİMER Resmî Web Sitesi',
    },
    domainBadge: 'yimer.gov.tr',
    url: 'https://www.yimer.gov.tr',
    description: {
      ru: 'Обращения в службу YİMER онлайн, памятки по правилам пребывания и контакты линии 157.',
      en: 'Online inquiries to the Migration Directorate support team and official visa/stay advisories.',
      de: 'Online-Kontakt zur Ausländerhilfe der Migrationsbehörde und offizielle Merkblätter.',
      tr: 'Göç İdaresi bilgilendirme ve yabancı iletişim merkezi destek sayfası.',
    },
  },

  // Culture & checks
  {
    id: 'muze',
    category: 'culture_checks',
    name: {
      ru: 'Музеи Турции и билеты (Müze.gov.tr)',
      en: 'Turkish Museums & Official Tickets',
      de: 'Türkische Museen & Eintrittspreise',
      tr: 'T.C. Müzeleri ve MüzeKart',
    },
    domainBadge: 'muze.gov.tr',
    url: 'https://muze.gov.tr',
    description: {
      ru: 'Точное расписание работы античных руин (Каунос, Ксанф, Патара, Тлос, Книдос) и официальные тарифы в евро/лирах.',
      en: 'Live seasonal opening hours and official euro tariffs for Kaunos, Xanthos, Patara, Tlos, and Knidos.',
      de: 'Aktuelle Öffnungszeiten und Eintrittspreise für Kaunos, Xanthos, Patara, Tlos & Knidos.',
      tr: 'Ören yeri ziyaret saatleri, yabancı misafir bilet tarifeleri ve T.C. vatandaşları için MüzeKart.',
    },
  },
  {
    id: 'tursab-portal',
    category: 'culture_checks',
    name: {
      ru: 'Реестр лицензий TÜRSAB',
      en: 'TÜRSAB Agency Verification',
      de: 'TÜRSAB Lizenz-Register',
      tr: 'TÜRSAB Belge Doğrulama',
    },
    domainBadge: 'tursab.org.tr',
    url: 'https://www.tursab.org.tr',
    description: {
      ru: 'Проверка легальности турецких турфирм, трансферных компаний и агентств по аренде вилл.',
      en: 'Verify license numbers of tour agencies, shuttle operators, and holiday villa rental firms.',
      de: 'Prüfung der offiziellen Lizenznummer von Reiseveranstaltern und Villenagenturen.',
      tr: 'Tur, transfer ve villa kiralama acentelerinin yetki belgesini doğrulama.',
    },
  },
  {
    id: 'shgm-portal',
    category: 'culture_checks',
    name: {
      ru: 'Регистрация дронов SHGM (İHA)',
      en: 'SHGM Drone Registry & Airspace Map',
      de: 'SHGM Drohnen-Registrierung',
      tr: 'SHGM İHA / Drone Sistemi',
    },
    domainBadge: 'iha.shgm.gov.tr',
    url: 'https://iha.shgm.gov.tr',
    description: {
      ru: 'Оформление разрешений на полёты дронов весом более 500 г и карта запретных зон (красная зона вокруг DLM).',
      en: 'Flight permits and no-fly airspace maps (crucial around DLM airport and archaeological sites).',
      de: 'Fluggenemigungen für Drohnen über 500 g und Sperrzonen-Karte rund um DLM.',
      tr: '500 g üzeri İHA kaydı, uçuş izni başvurusu ve yasak hava sahası haritaları.',
    },
  },
];

export const ESSENTIAL_APPS: EssentialAppItem[] = [
  {
    id: 'offline-maps',
    badge: {
      ru: 'НАВИГАЦИЯ ОФЛАЙН',
      en: 'OFFLINE MAPS',
      de: 'OFFLINE-KARTEN',
      tr: 'ÇEVRİMDIŞI HARİTA',
    },
    name: 'Google Maps / Organic Maps',
    description: {
      ru: 'Скачайте карту провинции Мугла в память телефона: в горных ущельях между Гёчеком и Дальяном или на Ликийской тропе мобильная связь часто пропадает.',
      en: 'Download Muğla offline regions before landing — mountain canyons between Göcek and Dalyan or Lycian Way valleys drop mobile data frequently.',
      de: 'Laden Sie die Region Muğla vorab herunter — in den Bergen zwischen Göcek und Dalyan bricht das Netz teils ab.',
      tr: 'Göcek–Dalyan orman yolları ve Likya Yolu vadilerinde sinyalin kesilmesine karşı Muğla bölgesini çevrimdışı indirin.',
    },
    tip: {
      ru: 'Organic Maps показывает пешеходные тропы точнее Google.',
      en: 'Organic Maps outlines foot trails & spring taps better than Google.',
      de: 'Organic Maps zeigt Wanderwege meist präziser als Google.',
      tr: 'Organic Maps doğa yürüyüşü patikalarını daha detaylı gösterir.',
    },
  },
  {
    id: 'muglakart',
    badge: {
      ru: 'ТРАНСПОРТ МУГЛЫ',
      en: 'MUĞLA TRANSIT',
      de: 'NAHVERKEHR MUĞLA',
      tr: 'TOPLU TAŞIMA',
    },
    name: 'MuğlaKart Mobile',
    description: {
      ru: 'Мониторинг маршрутов городских и пригородных автобусов MUTTAŞ на карте в реальном времени и пополнение транспортной карты.',
      en: 'Track municipal MUTTAŞ coaches and local routes live across Fethiye, Dalaman, and Marmaris.',
      de: 'Live-Verfolgung der kommunalen MUTTAŞ-Busse zwischen Fethiye, Dalaman und Marmaris.',
      tr: 'Muğla içi MUTTAŞ ve belediye otobüslerinin canlı konumunu ve bakiye işlemlerini takip edin.',
    },
    tip: {
      ru: 'Проезд на белых муниципальных автобусах также оплачивается бесконтактной картой.',
      en: 'You can also tap most contactless Visa/Mastercard cards directly on board.',
      de: 'Alternativ geht auf vielen Linien direktes Zahlen per kontaktloser Bankkarte.',
      tr: 'Pek çok hatta temassız banka kartıyla da ödeme yapılabilir.',
    },
  },
  {
    id: 'bitaksi-uber',
    badge: {
      ru: 'ТАКСИ ПО СЧЁТЧИКУ',
      en: 'METERED TAXIS',
      de: 'TAXI MIT TAXAMETER',
      tr: 'TAKSİ ÇAĞIRMA',
    },
    name: 'BiTaksi / Uber',
    description: {
      ru: 'В городах масштаба Фетхие и Мармариса приложения вызывают официальное жёлтое такси с привязкой к счётчику (таксометру) и маршруту на экране.',
      en: 'Summon licensed yellow street cabs cleanly in Fethiye and Marmaris with GPS route tracking and metered pricing.',
      de: 'Bestellt in Fethiye und Marmaris reguläre gelbe Taxis samt GPS-Route und Taxameter.',
      tr: 'Fethiye ve Marmaris gibi merkezlerde resmi sarı taksileri taksimetre ve rota takibiyle çağırın.',
    },
    tip: {
      ru: 'В небольших деревнях (Дальян, Паламутбюкю) проще просить вызов через ресепшн или жёлтую кнопку такси на дереве.',
      en: 'In tiny villages (Dalyan, Palamutbükü), use local taxi-stand buttons or your hotel desk.',
      de: 'In kleinen Orten (Dalyan, Palamutbükü) rufen Hotelrezeption oder Taxiklingel schneller.',
      tr: 'Küçük beldelerde durak butonları veya otel resepsiyonu üzerinden çağırmak daha hızlıdır.',
    },
  },
  {
    id: 'translate-pack',
    badge: {
      ru: 'ПЕРЕВОДЧИК ОФЛАЙН',
      en: 'OFFLINE TRANSLATE',
      de: 'OFFLINE-ÜBERSETZER',
      tr: 'ÇEVRİMDIŞI ÇEVİRİ',
    },
    name: 'Google Translate (Turkish Pack)',
    description: {
      ru: 'Незаменимо в дежурных аптеках (перевести рецепт или симптомы фармацевту), в госпиталях и при общении с водителями сельских долмушей.',
      en: 'Essential inside overnight duty pharmacies (explaining symptoms or active ingredients) and on rural dolmuş routes.',
      de: 'Unverzichtbar in Nachtapotheken (Wirkstoffe/Symptome) sowie im ländlichen Dolmuş.',
      tr: 'Acil durumlarda yabancı misafirler, doktor veya eczacı ile hızlı anlaşma sağlar.',
    },
    tip: {
      ru: 'Загрузите турецкий языковой пакет по Wi-Fi ещё дома — работает по фото этикеток.',
      en: 'Download the Turkish camera-translate pack over Wi-Fi before flying.',
      de: 'Türkisches Sprachpaket inkl. Kameraübersetzung vorab per WLAN laden.',
      tr: 'Kamera ile çeviri için Türkçe dil paketini uçuş öncesi indirin.',
    },
  },
];

export const CONTACTS_FAQS: ContactsFaq[] = [
  {
    id: 'faq-roaming-dial',
    question: {
      ru: 'Сработает ли короткий номер 112 или 157 с российской/европейской SIM-карты в роуминге?',
      en: 'Do short numbers like 112, 157, or 176 work from a foreign roaming SIM card?',
      de: 'Funktionieren Kurzwahlen wie 112, 157 oder 176 auch mit einer deutschen Roaming-SIM?',
      tr: '112, 157 veya 176 gibi kısa numaralar yabancı hatlardan (roaming) çalışır mı?',
    },
    answer: {
      ru: 'Единый номер 112 работает бесплатно с любой SIM-карты (даже без денег на балансе и в роуминге), так как привязан к локальным вышкам. Для Alo 176 и YİMER 157 зарубежные операторы иногда не пропускают 3-значный набор — в этом случае набирайте полные городские номера +90 312 176 11 22 и +90 312 157 11 22, указанные на этой странице.',
      en: '112 is a universal GSM emergency line and connects free of charge on local Turkish towers even from foreign roaming SIMs or with zero credit. For Alo 176 and YİMER 157, some foreign carriers block 3-digit short codes — simply use the full +90 312 176 11 22 and +90 312 157 11 22 backups listed above.',
      de: 'Der Notruf 112 funktioniert als internationaler GSM-Standard kostenlos über jedes türkische Netz, auch im Roaming. Bei Alo 176 und YİMER 157 blockieren manche ausländische Anbieter Kurzwahlen — nutzen Sie dann einfach die vollen Vorwahlnummern +90 312 176 11 22 bzw. +90 312 157 11 22.',
      tr: '112 tüm yabancı ve yerli hatlardan (bakiyesiz olsa bile) ücretsiz bağlanır. Yurt dışı operatörlü SIM kartlarda Alo 176 veya 157 kısa kodları açılmazsa +90 312 176 11 22 ve +90 312 157 11 22 tam numaralarını arayın.',
    },
  },
  {
    id: 'faq-kas-pharmacy',
    question: {
      ru: 'Почему на сайте аптек Муглы (muglaeo.org.tr) я не могу найти Каш и Калкан?',
      en: 'Why can’t I find Kaş or Kalkan on the Muğla Pharmacists (muglaeo.org.tr) page?',
      de: 'Warum fehlen Kaş und Kalkan auf der Apothekenliste von Muğla (muglaeo.org.tr)?',
      tr: 'Muğla Eczacı Odası (muglaeo.org.tr) listesinde neden Kaş ve Kalkan görünmüyor?',
    },
    answer: {
      ru: 'Граница между провинциями Мугла и Анталья проходит как раз перед Калканом и Кашем (по ущелью реки Эшен). Поэтому Фетхие и Олюдениз относятся к Мугле (muglaeo.org.tr), а Каш и Калкан — к Анталье. Для Каша используйте сайт Фармацевтической палаты Антальи (antalyaeo.org.tr) или единый поиск e-Devlet.',
      en: 'The provincial boundary sits right along the Eşen river valley just west of Kalkan. Fethiye & Dalaman belong to Muğla (muglaeo.org.tr), while Kalkan and Kaş belong administratively to Antalya Province — check antalyaeo.org.tr or the national e-Devlet search instead.',
      de: 'Die Provinzgrenze zwischen Muğla und Antalya verläuft direkt westlich von Kalkan. Während Dalaman, Fethiye und Marmaris zu Muğla gehören, zählen Kalkan und Kaş zur Provinz Antalya (antalyaeo.org.tr oder e-Devlet).',
      tr: 'Muğla–Antalya il sınırı Eşen Çayı hattından geçer. Fethiye ve Dalaman Muğla ilinde iken Kaş ve Kalkan Antalya iline bağlıdır; bu nedenle Antalya Eczacı Odası (antalyaeo.org.tr) veya e-Devlet kullanılmalıdır.',
    },
  },
  {
    id: 'faq-passport-loss',
    question: {
      ru: 'Что делать, если потерял загранпаспорт на отдыхе в Фетхие или Мармарисе?',
      en: 'What is the exact sequence if I lose my passport in Fethiye or Marmaris?',
      de: 'Was muss man tun, wenn der Reisepass in Fethiye oder Marmaris verloren geht?',
      tr: 'Fethiye veya Marmaris’te yabancı misafirin pasaportu kaybolursa ilk ne yapılmalı?',
    },
    answer: {
      ru: '1) Обратитесь в ближайший участок полиции (Polis Merkezi) или жандармерии (Jandarma — если за городом) для получения протокола об утере (Kayıp Eşya Tutanağı). Без этой бумаги вас не посадят на обратный рейс и не примут в консульстве. 2) Позвоните в своё консульство (для РФ — Генконсульство в Анталье +90 242 248 32 02; для DACH — Измир/Анталья; для UK — Почётное консульство в Фетхие) и оформите свидетельство на возвращение.',
      en: '1) Report immediately to the nearest city police (Polis) or rural Jandarma station to obtain an official Lost Property Report (Kayıp Eşya Tutanağı). 2) Contact your embassy or consulate listed above with copies/photos of your passport and flight ticket to issue an Emergency Travel Document.',
      de: '1) Lassen Sie sofort bei der nächsten Polizei (Polis) oder Gendarmerie (Jandarma) eine Verlustbescheinigung (Kayıp Eşya Tutanağı) ausstellen. 2) Melden Sie sich telefonisch bei Ihrem zuständigen Konsulat (Izmir für Muğla / Antalya für Kaş) für einen Reiseausweis zur Rückkehr.',
      tr: '1) En yakın Polis Merkezi veya Jandarma karakoluna başvurup resmî Kayıp Eşya Tutanağı alın. 2) Pasaport fotokopiniz ve tutanakla birlikte kendi konsolosluğunuzdan geçici dönüş belgesi düzenletin.',
    },
  },
  {
    id: 'faq-tursab',
    question: {
      ru: 'Как быстро проверить, что продавец виллы или яхт-тура в регионе не мошенник?',
      en: 'How can I verify that a villa rental site or excursion seller is legally licensed in Turkey?',
      de: 'Wie prüfe ich, ob ein Villen- oder Ausflugsanbieter in der Türkei offiziell lizenziert ist?',
      tr: 'Bölgedeki villa kiralama sitesinin veya tur acentesinin yasal olduğunu nasıl doğrularım?',
    },
    answer: {
      ru: 'В Турции любая законная туркомпания и официальный посредник по аренде вилл/туров обязаны состоять в ассоциации TÜRSAB и иметь номер лицензии (Belge No) с QR-кодом в футере сайта или на стойке уличного бюро. Введите этот номер в базу на сайте tursab.org.tr — сразу увидите настоящее юрлицо и город регистрации.',
      en: 'Every legal tour agency, yacht broker, and holiday villa operator in Turkey must hold an active TÜRSAB license number (Belge No) and verification QR badge. Paste that number into the official tursab.org.tr registry before wiring deposits.',
      de: 'Jedes legale Reisebüro und jede offizielle Villenagentur in der Türkei benötigt eine TÜRSAB-Lizenznummer (Belge No). Prüfen Sie diese vorab direkt im Register auf tursab.org.tr.',
      tr: 'Türkiye’de yetkili her tur ve villa kiralama acentesi TÜRSAB işletme belgesine ve QR doğrulama koduna sahip olmak zorundadır; tursab.org.tr üzerinden saniyeler içinde teyit edebilirsiniz.',
    },
  },
  {
    id: 'faq-drones',
    question: {
      ru: 'Нужно ли разрешение на запуск дрона над Олюденизом или руинами Кауноса?',
      en: 'Do I need a permit to fly a drone around Ölüdeniz, Kaunos ruins, or Dalaman?',
      de: 'Braucht man eine Genehmigung für Drohnenflüge in Ölüdeniz, Kaunos oder Dalaman?',
      tr: 'Ölüdeniz, Kaunos veya Dalaman çevresinde drone uçurmak için izin gerekir mi?',
    },
    answer: {
      ru: 'Да. Дроны весом от 500 г подлежат обязательной регистрации в системе гражданской авиации SHGM (iha.shgm.gov.tr) с получением разрешения на каждый вылет. Более того, окрестности аэропорта Даламан, парапланерные коридоры Бабадага в Олюденизе, военные объекты в Мармарисе/Аксазе и античные руины являются строгими бесполётными зонами (Notam / Red Zone) — запуск без разрешения грозит крупным штрафом и конфискацией.',
      en: 'Yes. Drones weighing 500 g or more require registration and flight permissions on iha.shgm.gov.tr. In addition, the Dalaman Airport perimeter, Babadağ paragliding airspace in Ölüdeniz, military zones around Marmaris/Aksaz, and archaeological ruins are strict red zones where unauthorized flying carries heavy fines and confiscation.',
      de: 'Ja. Drohnen ab 500 g erfordern eine Registrierung und Flugfreigabe über iha.shgm.gov.tr. Rund um den Flughafen DLM, den Gleitschirm-Luftraum in Ölüdeniz, Militärzonen bei Marmaris sowie antike Stätten herrscht striktes Flugverbot.',
      tr: 'Evet. 500 g üzeri İHA’lar için SHGM sistemine (iha.shgm.gov.tr) kayıt ve uçuş izni zorunludur. Ayrıca Dalaman Havalimanı çevresi, Ölüdeniz yamaç paraşütü hava sahası, Marmaris/Aksaz askerî bölgeleri ve ören yerleri üzerinde izinsiz uçuş ağır idari para cezasına tabidir.',
    },
  },
];
