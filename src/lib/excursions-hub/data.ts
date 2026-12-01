// SOURCE [01.12.2026]: Ориентиры цен и форматов экскурсий побережья Даламана и Фетхие: GetYourGuide (URL: https://www.getyourguide.com/fethiye-l1373/), Sputnik8 (URL: https://www.sputnik8.com/ru/fethiye) и Tripster (URL: https://experience.tripster.ru/experience/Fethiye/).

import {
  ExcursionCardItem,
  ExcursionsFaq,
  GuidePortalItem,
  LocaleCode,
  Marine3DHubBridge,
} from './types';

export function resolveExcursionsLocale(raw?: string): LocaleCode {
  if (raw === 'ru' || raw === 'en' || raw === 'de' || raw === 'tr') {
    return raw;
  }
  return 'en';
}

export const GUIDE_PORTALS: GuidePortalItem[] = [
  {
    id: 'tripster',
    kind: 'private_guide',
    badge: {
      ru: 'ЧАСТНЫЕ ГИДЫ • RU / АВТОРСКИЕ',
      en: 'PRIVATE LOCAL GUIDES (RU)',
      de: 'PRIVATE GUIDES (RU)',
      tr: 'ÖZEL REHBERLER (RUSÇA)',
    },
    name: 'Tripster (Трипстер)',
    domain: 'experience.tripster.ru',
    languages: {
      ru: 'Русский · живые отзывы',
      en: 'Russian-speaking local guides',
      de: 'Russischsprachige Privatguides',
      tr: 'Rusça konuşan yerel rehberler',
    },
    description: {
      ru: 'Главная русскоязычная площадка, где частные гиды, историки, яхтсмены и экспаты публикуют индивидуальные маршруты: Кекова и Мира на авто, Ликийская тропа, нетуристические бухты и гастротуры.',
      en: 'Leading marketplace where Russian-speaking licensed guides and expats publish private custom routes across Fethiye, Dalyan, Kekova, and Kaş.',
      de: 'Führende Plattform für maßgeschneiderte Privattouren mit russischsprachigen lokalen Guides.',
      tr: 'Özel araçlı Kekova, Likya Yolu ve gastronomi turları sunan önde gelen bireysel rehber platformu.',
    },
    bestFor: {
      ru: 'Семьям и мини-группам 2–6 чел., кто хочет своего гида с авто без автобусной толпы.',
      en: 'Couples & families wanting a private car + historian guide without big-bus stops.',
      de: 'Familien & Kleingruppen, die individuelle Betreuung im Privatwagen suchen.',
      tr: 'Büyük otobüs grupları olmadan özel araç ve rehber isteyen aileler.',
    },
    commissionTip: {
      ru: 'На сайте платится предоплата 20–25%, остальное — гиду на месте.',
      en: 'Online booking requires a small deposit; remainder is paid to the guide.',
      de: 'Anzahlung online, Restbetrag meist direkt beim Guide vor Ort.',
      tr: 'Ön ödeme çevrimiçi yapılır, kalan tutar tur günü rehbere ödenir.',
    },
  },
  {
    id: 'toursbylocals',
    kind: 'private_guide',
    badge: {
      ru: 'ЧАСТНЫЕ ГИДЫ • EN / МЕЖДУНАРОДНЫЕ',
      en: 'LICENSED PRIVATE GUIDES (EN)',
      de: 'LIZENZIERTE PRIVATGUIDES (EN)',
      tr: 'LİSANSLI ÖZEL REHBERLER (EN)',
    },
    name: 'ToursByLocals',
    domain: 'toursbylocals.com',
    languages: {
      ru: 'English · DE · FR · TR',
      en: 'English, German & Multilingual',
      de: 'Englisch, Deutsch & weitere Sprachen',
      tr: 'İngilizce, Almanca ve çok dilli',
    },
    description: {
      ru: 'Крупнейший англоязычный аналог Tripster для поиска сертифицированных турецких гидов Министерства культуры (Kokartlı Rehber) с частным минивэном в Фетхие, Мармарисе и Каше.',
      en: 'Premier international platform for hiring vetted, Ministry-licensed private Turkish guides (Kokartlı Rehber) with private AC vehicles across Fethiye, Dalyan, and Marmaris.',
      de: 'Weltweiter Marktführer für zertifizierte englisch-/deutschsprachige Privatguides inkl. eigenem Fahrzeug.',
      tr: 'Kültür ve Turizm Bakanlığı kokartlı profesyonel özel rehberleri bulabileceğiniz küresel platform.',
    },
    bestFor: {
      ru: 'Англо- и немецкоязычных путешественников, круизных пассажиров и сложных археологических туров.',
      en: 'Tailor-made archaeology tours (Xanthos, Letoon, Kaunos) and cruise-ship shore excursions.',
      de: 'Maßgeschneiderte Archäologie-Tage (Xanthos, Kaunos, Tlos) ab Fethiye oder Marmaris.',
      tr: 'Özel arkeoloji rotaları ve yabancı misafir grupları için birebir.',
    },
    commissionTip: {
      ru: 'Все гиды проходят строгую проверку лицензии; оплата защищена гарантией платформы.',
      en: 'Every guide passes strict license vetting with full card payment protection.',
      de: 'Geprüfte Lizenzen mit voller Kartenzahlungsabsicherung.',
      tr: 'Tüm rehberler resmî kokart doğrulamasından geçer.',
    },
  },
  {
    id: 'sputnik8',
    kind: 'group_active',
    badge: {
      ru: 'ГРУППОВЫЕ И АКТИВНЫЕ • RU',
      en: 'GROUP & BOAT TOURS (RU)',
      de: 'GRUPPENTOUREN (RU)',
      tr: 'GRUP VE TEKNE TURLARI (RU)',
    },
    name: 'Sputnik8 (Спутник8)',
    domain: 'sputnik8.com',
    languages: {
      ru: 'Русский · карты РФ и зарубежные',
      en: 'Russian-speaking groups',
      de: 'Russischsprachige Gruppen',
      tr: 'Rusça grup turları',
    },
    description: {
      ru: 'Удобный каталог групповых и морских экскурсий по цене в 1.5–2 раза ниже отельных гидов: 12 островов Гёджека, река Дальян с черепахами, парапланы Бабадаг и каньон Саклыкент.',
      en: 'Popular value aggregator for shared boat trips, Ölüdeniz paragliding, Dalyan mud baths, and Saklıkent jeep safaris.',
      de: 'Preiswerter Anbieter für Gruppenausflüge, Bootstouren und Paragliding.',
      tr: 'Tekne turları, yamaç paraşütü ve Dalyan gezilerinde uygun grup fiyatları.',
    },
    bestFor: {
      ru: 'Экономных групповых выездов с трансфером из отеля и поддержкой карт РФ.',
      en: 'Budget-friendly group excursions with hotel pick-up and easy cancellation.',
      de: 'Günstige Gruppenausflüge inkl. Hoteltransfer.',
      tr: 'Otelden transferli ekonomik grup turları.',
    },
    commissionTip: {
      ru: 'Принимает как российские карты «Мир»/РФ, так и зарубежные карты.',
      en: 'Supports clear upfront pricing without street-booth haggling.',
      de: 'Klare Festpreise ohne Feilschen am Hafen.',
      tr: 'Sokak tezgahlarıyla pazarlık etmeden sabit fiyatlı rezervasyon.',
    },
  },
  {
    id: 'getyourguide',
    kind: 'group_active',
    badge: {
      ru: 'ЛИДЕР ЕВРОПЫ • EN / DE / TR / RU',
      en: 'GLOBAL LEADER • 24H FREE CANCEL',
      de: 'MARKTFÜHRER • 24H STORNO',
      tr: 'KÜRESEL LİDER • 24 SAAT İPTAL',
    },
    name: 'GetYourGuide',
    domain: 'getyourguide.com',
    languages: {
      ru: 'EN · DE · TR · RU · мобильный билет',
      en: 'EN · DE · TR · instant QR ticket',
      de: 'Deutsch · Englisch · Türkisch',
      tr: 'TR · EN · DE · anında QR bilet',
    },
    description: {
      ru: 'Международный стандарт бронирования активностей: быстрый заказ параглайдинга в Олюденизе, дайвинга в Каше и сафари с бесплатной отменой за 24 часа и привязкой к Apple/Google Pay.',
      en: 'Seamless instant booking for Ölüdeniz tandem paragliding, Kaş scuba dives, jeep safaris, and boat tours with 24-hour free cancellation.',
      de: 'Sofortige Bestätigung für Paragliding Ölüdeniz, Tauchen Kaş und Jeep-Safaris mit kostenloser Stornierung bis 24 Std. vorher.',
      tr: 'Ölüdeniz yamaç paraşütü, Kaş dalış ve jeep safari turlarında 24 saat ücretsiz iptal güvencesi.',
    },
    bestFor: {
      ru: 'Активного отдыха (параглайдинг, рафтинг, дайвинг) с понятной страховкой отмены при плохой погоде.',
      en: 'Active adventures where weather shifts (paragliding/boats) make 24h cancellation vital.',
      de: 'Aktivtouren (Paragliding, Rafting), bei denen kostenlose Umbuchung wichtig ist.',
      tr: 'Hava durumuna bağlı aktivitelerde (yamaç paraşütü/tekne) esnek iptal imkanı.',
    },
    commissionTip: {
      ru: 'Бесплатный перенос при отмене вылета параплана по ветру.',
      en: 'Automatic refund if Babadağ winds cancel your paragliding flight.',
      de: 'Volle Erstattung bei wetterbedingter Absage am Babadağ.',
      tr: 'Rüzgar nedeniyle uçuş iptalinde tam iade güvencesi.',
    },
  },
  {
    id: 'viator',
    kind: 'group_active',
    badge: {
      ru: 'TRIPADVISOR • МИЛЛИОНЫ ОТЗЫВОВ',
      en: 'TRIPADVISOR • VERIFIED REVIEWS',
      de: 'TRIPADVISOR • BEWERTUNGEN',
      tr: 'TRIPADVISOR • YORUM GÜVENCESİ',
    },
    name: 'Viator (Tripadvisor)',
    domain: 'viator.com',
    languages: {
      ru: 'EN · DE · многоязычные фильтры',
      en: 'English & International guides',
      de: 'Englisch & international',
      tr: 'İngilizce ve uluslararası turlar',
    },
    description: {
      ru: 'Глобальная база экскурсий от Tripadvisor: удобно отбирать конкретных проверенных операторов по рейтингу, читать реальные отзывы и брать частные трансфер-туры в Памуккале или Эфес.',
      en: 'Tripadvisor’s tour platform — ideal for vetting licensed day-trip operators to Pamukkale, Ephesus, Rhodes ferry packages, and Kekova.',
      de: 'Die Tourenplattform von Tripadvisor mit riesiger Auswahl bis nach Pamukkale & Ephesus.',
      tr: 'Pamukkale, Efes ve Kekova günübirlik paketlerinde binlerce doğrulanmış turist yorumuyla seçim imkanı.',
    },
    bestFor: {
      ru: 'Дальних однодневных поездок в Памуккале / Эфес и сложных комбинированных билетов.',
      en: 'Long-distance day tours (Pamukkale/Ephesus) and multi-stop private itineraries.',
      de: 'Tagesausflüge nach Pamukkale, Ephesus oder per Fähre nach Rhodos.',
      tr: 'Pamukkale ve Efes gibi tam günlük uzak mesafe kültür turları.',
    },
    commissionTip: {
      ru: 'Оплата возможна только зарубежной картой (Visa/Mastercard/PayPal).',
      en: 'Supports Reserve Now, Pay Later options on many Fethiye & Marmaris trips.',
      de: 'Oft „Jetzt reservieren, später zahlen“ möglich.',
      tr: 'Birçok turda şimdi ayırt sonra öde seçeneği sunar.',
    },
  },
];

export const EXCURSION_CARDS: ExcursionCardItem[] = [
  {
    id: 'paragliding-babadag',
    image: '/images/nature-parks/oludeniz-lagoon.jpg',
    resort: 'fethiye',
    format: 'group_active',
    badge: {
      ru: '№1 В ОЛЮДЕНИЗЕ • АДРЕНАЛИН',
      en: '#1 IN ÖLÜDENİZ • AIR',
      de: 'NR. 1 ÖLÜDENİZ • LUFT',
      tr: 'ÖLÜDENİZ #1 • YAMAÇ PARAŞÜTÜ',
    },
    title: {
      ru: 'Тандем-параглайдинг с горы Бабадаг (1960 м)',
      en: 'Tandem Paragliding Over Blue Lagoon (Babadağ 1,960m)',
      de: 'Tandem-Paragliding über der Blauen Lagune (Babadağ)',
      tr: 'Babadağ’dan Ölüdeniz Üzerinde Yamaç Paraşütü',
    },
    duration: {
      ru: '2–2.5 часа (полёт 25–40 мин)',
      en: '2–2.5 hrs (25–40 min airtime)',
      de: '2–2,5 Std. (25–40 Min. Flug)',
      tr: '2–2,5 saat (25–40 dk uçuş)',
    },
    priceGroupEur: {
      ru: '€105–€140 / чел. (+фото/видео)',
      en: '€105–€140 / person',
      de: '105–140 € / Person',
      tr: '€105–€140 / kişi',
    },
    pricePrivateEur: {
      ru: 'Индивидуальный слот на рассвете/закате по запросу',
      en: 'Sunset or sunrise pilot slots bookable directly',
      de: 'Sonnenuntergangs-Slots direkt wählbar',
      tr: 'Gün doğumu/batımı özel uçuş saati',
    },
    description: {
      ru: 'Обязательно берите утренний или предзакатный слот с лицензированной школой и страховкой THK; в цену часто не входит фотопакет GoPro (€25–€35).',
      en: 'Book morning or sunset slots with a certified THK-insured pilot; note that GoPro 360 media packs are usually paid separately (€25–€35).',
      de: 'Morgen- oder Sunset-Flug mit THK-Versicherung buchen; GoPro-Medienpaket oft separat (25–35 €).',
      tr: 'THK sigortalı lisanslı pilotlarla sabah veya gün batımı saatini seçin; fotoğraf/video paketi genelde ayrıdır.',
    },
    recommendedPortalId: 'getyourguide',
  },
  {
    id: 'dalyan-kaunos-river',
    image: '/images/thermal-spa/dalyan-mud-bath.jpg',
    resort: 'dalyan',
    format: 'group_active',
    badge: {
      ru: 'ПРИРОДА И ТЕРМЫ • ДАЛЬЯН',
      en: 'NATURE & HISTORY • DALYAN',
      de: 'NATUR & KULTUR • DALYAN',
      tr: 'DOĞA VE TARİH • DALYAN',
    },
    title: {
      ru: 'Речной круиз Дальян: гробницы Кауноса, грязи и пляж Изтузу',
      en: 'Dalyan River Cruise: Kaunos Tombs, Mud Baths & Turtle Beach',
      de: 'Dalyan Flussfahrt: Felsengräber, Schlammbad & İztuzu-Strand',
      tr: 'Dalyan Tekne Turu: Kral Mezarları, Çamur Banyosu ve İztuzu',
    },
    duration: {
      ru: 'Весь день (08:30–18:00)',
      en: 'Full day (08:30–18:00)',
      de: 'Ganztags (08:30–18:00)',
      tr: 'Tam gün (08:30–18:00)',
    },
    priceGroupEur: {
      ru: '€35–€50 / чел. в группе',
      en: '€35–€50 / person (group)',
      de: '35–50 € / Pers. (Gruppe)',
      tr: '€35–€50 / kişi (grup)',
    },
    pricePrivateEur: {
      ru: '€180–€260 приватная лодка по каналу на компанию',
      en: '€180–€260 private river boat',
      de: '180–260 € privates Flussboot',
      tr: '€180–€260 özel kanal teknesi',
    },
    description: {
      ru: 'Маршрут на весь день: камышовые заросли дельты, 2400-летние скальные гробницы, сероводородные ванны и пляж черепах Caretta-Caretta.',
      en: 'Full-day river delta adventure combining thermal mineral springs, ancient rock tombs, blue crab lunch, and Loggerhead Turtle nesting sands.',
      de: 'Flussdelta mit Schwefel-Schlammbad, antiken Felsengräbern & Schildkrötenstrand.',
      tr: 'Termal çamur banyosu, antik kaya mezarları ve Caretta Caretta yuvalama alanı İztuzu plajı tek rotada.',
    },
    recommendedPortalId: 'sputnik8',
  },
  {
    id: 'saklikent-tlos-jeep',
    image: '/images/canyons-rivers/turgut-waterfall.jpg',
    resort: 'fethiye',
    format: 'group_active',
    badge: {
      ru: 'КАНЬОНЫ И ДЖИПЫ • ПРОХЛАДА',
      en: 'CANYONS & OFF-ROAD',
      de: 'SCHLUCHTEN & JEEP-SAFARI',
      tr: 'KANYON VE JEEP SAFARİ',
    },
    title: {
      ru: 'Каньон Саклыкент, античный Тлос и водопады на джипах',
      en: 'Saklıkent Gorge, Ancient Tlos & Gizlikent Waterfall Safari',
      de: 'Saklıkent-Schlucht, antikes Tlos & Wasserfälle im Jeep',
      tr: 'Saklıkent Kanyonu, Antik Tlos ve Şelale Jeep Safarisi',
    },
    duration: {
      ru: '08:30–17:30',
      en: '08:30–17:30',
      de: '08:30–17:30',
      tr: '08:30–17:30',
    },
    priceGroupEur: {
      ru: '€30–€45 / чел. с обедом',
      en: '€30–€45 / person w/ lunch',
      de: '30–45 € / Pers. inkl. Mittagessen',
      tr: '€30–€45 / kişi (yemek dahil)',
    },
    pricePrivateEur: {
      ru: '€190–€260 индивидуальный джип / гид',
      en: '€190–€260 private jeep / guide',
      de: '190–260 € privater Jeep',
      tr: '€190–€260 özel araç ve rehber',
    },
    description: {
      ru: 'Спасение от июльского пекла: в ущелье Саклыкент вода +10 °C даже в августе. Возьмите аквашузы (или купите на входе).',
      en: 'Ultimate summer heat escape: icy +10 °C canyon river water even in August. Bring water shoes for wet boulders.',
      de: 'Erfrischung im Hochsommer: +10 °C kühles Gebirgswasser in der Schlucht.',
      tr: 'Ağustos sıcağında +10 °C buzul suyu ile serinleme fırsatı; deniz ayakkabısı yanınızda olsun.',
    },
    recommendedPortalId: 'tripster',
  },
  {
    id: 'kekova-kas-private',
    image: '/images/islands-bays/gemiler-island.jpg',
    resort: 'kas',
    format: 'private_guide',
    badge: {
      ru: 'АВТОРСКИЙ ГИД • КАШ / КЕКОВА',
      en: 'PRIVATE GUIDE • KAŞ & KEKOVA',
      de: 'PRIVATGUIDE • KAŞ & KEKOVA',
      tr: 'ÖZEL REHBER • KAŞ & KEKOVA',
    },
    title: {
      ru: 'Затонувший город Кекова, Мира Ликийская и Каш с частным гидом',
      en: 'Private Sunken City Kekova, Myra Tombs & Kaş Custom Day',
      de: 'Versunkene Stadt Kekova, Myra & Kaş mit privatem Guide',
      tr: 'Özel Rehberle Kekova Batık Şehir, Myra ve Kaş Günübirlik',
    },
    duration: {
      ru: '9–10 часов (индивидуальное авто + лодка)',
      en: '9–10 hrs (private vehicle + boat)',
      de: '9–10 Std. (Privatwagen + Boot)',
      tr: '9–10 saat (özel araç + tekne)',
    },
    priceGroupEur: {
      ru: 'Групповой автобус ~€55–€70 / чел.',
      en: 'Shared bus tour ~€55–€70 / person',
      de: 'Gruppenbus ~55–70 € / Pers.',
      tr: 'Grup turu ~€55–€70 / kişi',
    },
    pricePrivateEur: {
      ru: '€240–€380 за всю группу 1–6 чел.',
      en: '€240–€380 total (1–6 guests)',
      de: '240–380 € pauschal (1–6 Gäste)',
      tr: '€240–€380 toplam (1–6 kişi)',
    },
    description: {
      ru: 'Формат, где частный гид окупается на 100%: едете без заездов в «ониксовые центры», купаетесь над ликийскими руинами Симены и обедаете в Каше.',
      en: 'Where hiring a private guide shines brightest: zero forced carpet/onyx factory stops, private boat over Simena ruins, and scenic coastal dining.',
      de: 'Ohne lästige Teppich-/Onyx-Verkaufsstopps direkt zu den versunkenen Ruinen von Simena.',
      tr: 'Zorunlu alışveriş durakları olmadan Simena kalesi ve batık şehir üzerinde özel rota.',
    },
    recommendedPortalId: 'toursbylocals',
  },
  {
    id: 'knidos-datca-private',
    image: '/images/ancient-cities/knidos-harbors.jpg',
    resort: 'marmaris',
    format: 'private_guide',
    badge: {
      ru: 'АВТОРСКИЙ МАРШРУТ • МАРМАРИС / ДАТЧА',
      en: 'PRIVATE ROUTE • DATÇA & KNİDOS',
      de: 'PRIVATTOUR • DATÇA & KNIDOS',
      tr: 'ÖZEL ROTA • DATÇA VE KNİDOS',
    },
    title: {
      ru: 'Мыс Книдос, Старая Датча и бухты Хисароню (авторский выезд)',
      en: 'Ancient Knidos Double Harbor, Old Datça & Bozburun Bays',
      de: 'Antikes Knidos, Alt-Datça & Buchten von Bozburun',
      tr: 'Antik Knidos Çift Liman, Eski Datça ve Bozburun Koyları',
    },
    duration: {
      ru: '8–9 часов из Мармариса или Даламана',
      en: '8–9 hrs from Marmaris or Dalaman',
      de: '8–9 Std. ab Marmaris oder Dalaman',
      tr: 'Marmaris veya Dalaman’dan 8–9 saat',
    },
    priceGroupEur: {
      ru: 'На обычных группах почти не возят',
      en: 'Rarely offered on standard bus tours',
      de: 'Kaum als Standard-Gruppentour verfügbar',
      tr: 'Standart grup turlarında nadirdir',
    },
    pricePrivateEur: {
      ru: '€220–€340 за индивидуальный тур на авто',
      en: '€220–€340 per private car tour',
      de: '220–340 € pro Privattour',
      tr: '€220–€340 özel araçlı tur',
    },
    description: {
      ru: 'Место встречи Эгейского и Средиземного морей: античный театр Книдоса, дегустация миндаля/тимьянового мёда и каменные улочки Эски-Датчи.',
      en: 'Visit where the Aegean meets the Mediterranean: seaside theater of Knidos, local almond harvests, and stone lanes of Old Datça.',
      de: 'Wo Ägäis und Mittelmeer zusammenfließen: Theater von Knidos, Mandelhöfe und Steinhäuser in Eski Datça.',
      tr: 'Ege ile Akdeniz’in buluştuğu Knidos tiyatrosu, badem bahçeleri ve taş sokaklı Eski Datça.',
    },
    recommendedPortalId: 'tripster',
  },
  {
    id: 'fethiye-food-market',
    image: '/images/markets-crafts/fethiye-market.jpg',
    resort: 'fethiye',
    format: 'private_guide',
    badge: {
      ru: 'ГАСТРОТУР И БАЗАРЫ • КАЯКЁЙ',
      en: 'FOOD TOUR & KAYAKÖY',
      de: 'KULINARIK & KAYAKÖY',
      tr: 'GASTRONOMİ VE KAYAKÖY',
    },
    title: {
      ru: 'Гастрономический Фетхие, рыбный рынок и город-призрак Каякёй',
      en: 'Fethiye Fish Market Gastro Walk & Kayaköy Ghost Village',
      de: 'Fischmarkt Fethiye Kulinarik-Tour & Geisterdorf Kayaköy',
      tr: 'Fethiye Balık Pazarı Lezzet Yürüyüşü ve Kayaköy',
    },
    duration: {
      ru: '4–5 часов (день или вечер)',
      en: '4–5 hrs (half day)',
      de: '4–5 Std. (Halbtagestour)',
      tr: '4–5 saat (yarım gün)',
    },
    priceGroupEur: {
      ru: 'Самостоятельно или в мини-группе €45–€60',
      en: 'Small-group food walks €45–€60',
      de: 'Kleingruppe ab 45–60 €',
      tr: 'Küçük grup yürüyüşü €45–€60',
    },
    pricePrivateEur: {
      ru: '€130–€210 с местным гидом',
      en: '€130–€210 private local host',
      de: '130–210 € mit privatem Host',
      tr: '€130–€210 yerel rehber eşliğinde',
    },
    description: {
      ru: 'Прогулка с местным жителем по вторничному/пятничному рынку Фетхие, выбор свежей рыбы к ужину и закат среди каменных руин Каякёя.',
      en: 'Stroll coastal bazaars with a local insider, hand-pick sea bream at the fish hall to be grilled nearby, and explore Kayaköy’s stone chapels.',
      de: 'Mit Insidern über den Basar von Fethiye schlendern, fangfrischen Fisch aussuchen & durch Kayaköy wandern.',
      tr: 'Yerel bir rehberle pazar tezgahlarını gezip balık halinde taze balık seçimi ve Kayaköy gün batımı.',
    },
    recommendedPortalId: 'viator',
  },
];

export const MARINE_3D_HUB_BRIDGES: Marine3DHubBridge[] = [
  {
    href: '/paragliding',
    badge: { ru: '3D-ХАБ', en: '3D HUB', de: '3D-HUB', tr: '3D REHBER' },
    title: {
      ru: 'Параглайдинг (Бабадаг 3D и слоты)',
      en: 'Paragliding (Babadağ 3D & Slots)',
      de: 'Paragliding (Babadağ 3D)',
      tr: 'Yamaç Paraşütü (Babadağ 3D)',
    },
    description: {
      ru: '4 стартовые площадки по высоте, ветровые лимиты, цены по сезонам и как проверить лицензию школы.',
      en: '4 takeoff elevations, wind windows, official fees & certified pilot checks.',
      de: 'Alle 4 Startrampen, Windfenster & Preise.',
      tr: '4 kalkış pisti, rüzgar limitleri ve uçuş saatleri.',
    },
  },
  {
    href: '/canyons-rivers',
    badge: { ru: '3D-КАРТА', en: '3D MAP', de: '3D-KARTE', tr: '3D HARİTA' },
    title: {
      ru: 'Каньоны, реки и водопады',
      en: 'Canyons, Rivers & Waterfalls',
      de: 'Schluchten & Wasserfälle',
      tr: 'Kanyonlar ve Şelaleler',
    },
    description: {
      ru: 'Саклыкент, рафтинг по реке Даламан, водопады Тургут и Гизликент — как доехать самому без экскурсии.',
      en: 'Saklıkent, Dalaman rafting, Turgut & Gizlikent waterfalls — DIY access guide.',
      de: 'Saklıkent, Rafting am Dalaman-Fluss & Wasserfälle.',
      tr: 'Saklıkent, Dalaman rafting ve şelalelere kendi aracınızla ulaşım.',
    },
  },
  {
    href: '/ancient-cities',
    badge: { ru: 'РУИНЫ ЛИКИИ', en: 'ANCIENT RUINS', de: 'ANTIKE STÄTTEN', tr: 'ANTİK KENTLER' },
    title: {
      ru: 'Античные города и билеты в €',
      en: 'Ancient Cities & 2026 Ticket Calc',
      de: 'Antike Städte & Tickets',
      tr: 'Antik Kentler ve Biletler',
    },
    description: {
      ru: 'Каунос, Книдос, Ксанф, Патара, Тлос и Летоон на 3D-карте с калькулятором MuseumPass.',
      en: 'Kaunos, Knidos, Xanthos, Patara & Tlos with live MuseumPass cost check.',
      de: 'Kaunos, Knidos, Xanthos, Patara & Tlos mit MuseumPass-Check.',
      tr: 'Kaunos, Knidos, Xanthos, Patara ve MüzeKart hesaplayıcı.',
    },
  },
  {
    href: '/islands-bays',
    badge: { ru: 'МОРЕ И БУХТЫ', en: 'COVES & BAYS', de: 'BUCHTEN', tr: 'ADALAR VE KOYLAR' },
    title: {
      ru: 'Острова, заливы и лодочные туры',
      en: 'Islands, Bays & Coves (3D Map)',
      de: 'Inseln & Buchten (3D)',
      tr: 'Adalar ve Koylar (3D)',
    },
    description: {
      ru: '12 островов Гёджека, Долина Бабочек, Кекова и остров Клеопатры — сравнение групповых и частных лодок.',
      en: '12 Islands, Butterfly Valley, Kekova & Cleopatra Island compared.',
      de: '12 Inseln, Schmetterlingstal & Kekova.',
      tr: '12 Adalar, Kelebekler Vadisi ve Kekova.',
    },
  },
];

export const EXCURSIONS_FAQS: ExcursionsFaq[] = [
  {
    id: 'faq-hotel-guide-myth',
    question: {
      ru: 'Правда ли, что туристическая медстраховка «сгорает», если купить экскурсию не у отельного гида?',
      en: 'Does my travel insurance really void if I buy an excursion outside my hotel rep?',
      de: 'Verfällt meine Auslandskrankenversicherung, wenn ich Ausflüge nicht beim Reiseleiter buche?',
      tr: 'Otel dışından veya internetten tur alırsam seyahat sigortam geçersiz olur mu?',
    },
    answer: {
      ru: 'Нет, это самый частый миф на утренних встречах в отелях. Ваш полис привязан к факту страхового случая в период поездки (главное — чтобы в самом полисе был включён активный отдых / спорт, если вы идёте на рафтинг или параплан), а не к логотипу продавца билета. Единственное важное правило в Турции — выбирать организатора или агрегатора с лицензией TÜRSAB и проверять отзывы.',
      en: 'No — that is a classic sales scare tactic at hotel welcome briefings. Your travel insurance depends on your policy’s sports/activity rider (e.g. paragliding or rafting coverage), NOT on who sold you the ticket. Just make sure the actual tour operator holds an official TÜRSAB license.',
      de: 'Nein — das ist ein klassischer Verkaufs-Mythos der Reiseleiter. Ihre Versicherung gilt je nach Police-Deckung (Sport-/Aktiv-Baustein), völlig unabhängig davon, wo Sie den Ausflug gebucht haben.',
      tr: 'Hayır — poliçeniz ekstrem/spor aktivitelerini kapsadığı sürece geçerlidir; biletin kimden alındığı sigortayı iptal etmez. Önemli olan seçtiğiniz acentenin TÜRSAB belgeli olmasıdır.',
    },
  },
  {
    id: 'faq-private-vs-group',
    question: {
      ru: 'Когда выгоднее брать частного гида (Tripster / ToursByLocals), а когда групповой тур?',
      en: 'When does hiring a private guide (Tripster / ToursByLocals) beat a group excursion?',
      de: 'Wann lohnt sich ein privater Guide statt einer Gruppentour?',
      tr: 'Ne zaman özel rehber (Tripster / ToursByLocals), ne zaman grup turu seçilmeli?',
    },
    answer: {
      ru: 'Если вас 3–5 человек (семья или компания) и вы едете в Кекову, Каунос, Книдос или Памуккале: цена за приватное авто с гидом (€200–€340 за всех) сопоставима с 4 билетами в большой автобус, но вы выезжаете в удобное время, не тратите 2 часа на сбор людей по 15 отелям и пропускаете навязанные магазины оникса/текстиля. Для простых лодочных прогулок «12 островов» или рафтинга на 1–2 человек, наоборот, в разы дешевле групповой выезд через Sputnik8 / GetYourGuide.',
      en: 'If you are a family or group of 3–6 heading to cultural routes (Kekova, Kaunos, Knidos, Ephesus), splitting a private guide & minivan (€220–€360 total) rivals bus-ticket costs while skipping 90-minute hotel pick-up loops and forced shopping stops. For 1–2 guests doing simple 12-Islands boat trips or rafting, group tours on GetYourGuide/Sputnik8 cost far less.',
      de: 'Ab 3–5 Personen auf Kulturrouten (Kekova, Knidos, Kaunos) ist ein privater Guide im Kleinbus kaum teurer als Einzeltickets — aber ohne Hotel-Abholmarathons und Verkaufsstopps. Für 1–2 Gäste beim Rafting oder auf Ausflugsbooten bleibt die Gruppentour günstiger.',
      tr: '3–6 kişilik aile ve gruplarda Kekova, Knidos gibi kültür rotalarında özel rehberli araç, toplamda grup biletine yakın fiyata çok daha konforlu olur. 1–2 kişilik tekne veya raftinglerde ise grup turları çok daha ekonomiktir.',
    },
  },
  {
    id: 'faq-paragliding-weather',
    question: {
      ru: 'Что происходит с оплаченной бронью параплана или морской прогулки, если портится погода?',
      en: 'What happens to a booked paragliding or boat excursion if wind cancels the trip?',
      de: 'Was passiert bei Buchungen auf GetYourGuide oder Sputnik8, wenn Wind den Flug verhindert?',
      tr: 'Hava şartları nedeniyle yamaç paraşütü veya tekne turu iptal olursa ne olur?',
    },
    answer: {
      ru: 'На проверенных онлайн-площадках (GetYourGuide, Viator, Sputnik8, Tripster) действует жёсткое правило возврата 100% суммы или бесплатного переноса на другой день при отмене рейса службами безопасности горы Бабадаг или Береговой охраной.',
      en: 'Trusted platforms (GetYourGuide, Viator, Sputnik8, Tripster) guarantee either a free reschedule to the next clear weather slot or a full 100% refund when Babadağ Aviation or the Coast Guard halts operations.',
      de: 'Bei offizieller Absage durch die Flugsicherung am Babadağ oder die Küstenwache bieten GetYourGuide, Viator & Co. kostenlose Umbuchung oder 100 % Rückerstattung.',
      tr: 'Babadağ uçuş kontrol veya Sahil Güvenlik hava muhalefeti nedeniyle çıkışa izin vermezse güvenilir platformlar ücretsiz tarih değişikliği ya da %100 iade uygular.',
    },
  },
  {
    id: 'faq-diy-vs-tour',
    question: {
      ru: 'Какие места из Даламана и Фетхие легко посмотреть самому без экскурсии?',
      en: 'Which top sights around Dalaman & Fethiye are easy to visit DIY without buying a tour?',
      de: 'Welche Highlights lassen sich leicht auf eigene Faust ohne Tour besuchen?',
      tr: 'Dalaman ve Fethiye çevresinde tur almadan kendi başımıza nerelere kolayca gidebiliriz?',
    },
    answer: {
      ru: 'Голубую лагуну Олюдениза, город-призрак Каякёй, рынки Фетхие и термальные озёра Кёйджегиза проще и дешевле посетить на обычном долмуше или арендованном авто. А вот в каньон Саклыкент удобнее ехать на авто, тогда как прогулки «12 островов» и речной Дальян логичнее брать организованным туром или компанией в складчину с местным лодочником.',
      en: 'Ölüdeniz Lagoon, Kayaköy Ghost Village, Fethiye bazaars, and Tlos/Saklıkent are very straightforward by rental car or local dolmuş. Organized tours make much more sense for multi-stop boat cruises (12 Islands, Kekova) and Dalyan river logistics.',
      de: 'Ölüdeniz, Kayaköy, Tlos und Saklıkent lassen sich problemlos per Mietwagen oder Dolmuş abdecken. Bei Mehrstopp-Bootsfahrten (12 Inseln, Kekova, Dalyan) lohnt sich eine geführte Tour.',
      tr: 'Ölüdeniz, Kayaköy, Fethiye pazarları ve Saklıkent araç veya dolmuşla kolayca gezilebilir; 12 Adalar tekne gezisi ve Dalyan kanalı için ise tur veya özel tekne daha pratiktir.',
    },
  },
  {
    id: 'faq-russian-cards',
    question: {
      ru: 'Какие экскурсионные порталы работают с российскими картами в 2026 году?',
      en: 'Which tour booking portals support different payment methods (EU/US vs. Russian cards)?',
      de: 'Welche Zahlungsmittel akzeptieren die Portale?',
      tr: 'Hangi platformlar hangi ödeme kartlarını kabul ediyor?',
    },
    answer: {
      ru: 'Если у вас только российская карта («Мир»/РФ) — бронируйте на Sputnik8 и Tripster (предоплата в рублях онлайн, остальное гиду на месте в евро/лирах/долларах). Если есть зарубежная карта Visa/Mastercard или Apple/Google Pay — открыты все 5 площадок, включая GetYourGuide, Viator и ToursByLocals.',
      en: 'For international Visa/Mastercard/Apple Pay/PayPal, GetYourGuide, Viator, and ToursByLocals work seamlessly. For travelers holding Russian-issued cards, Sputnik8 and Tripster process deposits natively while settling balances locally.',
      de: 'GetYourGuide, Viator und ToursByLocals unterstützen alle gängigen EU/DACH-Karten sowie Apple/Google Pay; Sputnik8 und Tripster bedienen zusätzlich russische Zahlungssysteme.',
      tr: 'GetYourGuide, Viator ve ToursByLocals uluslararası Visa/Mastercard ve Apple Pay kabul eder; Sputnik8 ve Tripster ise Rus kartlarıyla ödeme imkanı sunar.',
    },
  },
];
