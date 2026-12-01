// SOURCE [01.12.2026]: Ориентиры форматов размещения, сезонности и условий бронирования на платформах Booking.com (URL: https://www.booking.com/), турецком шлюзе Otelz.com (URL: https://www.otelz.com/) и Trip.com (URL: https://www.trip.com/).

import {
  HotelGatewayCard,
  HotelsFaq,
  LocaleCode,
  ResortStayArea,
  StayFormatCard,
} from './types';

export function resolveHotelsLocale(raw?: string): LocaleCode {
  if (raw === 'ru' || raw === 'en' || raw === 'de' || raw === 'tr') {
    return raw;
  }
  return 'en';
}

export const RESORT_STAY_AREAS: ResortStayArea[] = [
  {
    id: 'fethiye',
    queryName: 'Fethiye',
    name: {
      ru: 'Фетхие и Олюдениз (Чалыш, Оваджик)',
      en: 'Fethiye & Ölüdeniz (Çalış, Ovacık)',
      de: 'Fethiye & Ölüdeniz (Çalış, Ovacık)',
      tr: 'Fethiye ve Ölüdeniz (Çalış, Ovacık)',
    },
    transferFromDlm: {
      ru: '45–60 мин от DLM (50 км)',
      en: '45–60 min from DLM (50 km)',
      de: '45–60 Min. ab DLM (50 km)',
      tr: 'DLM Havalimanına 45–60 dk',
    },
    vibe: {
      ru: 'Главный универсальный хаб: прогулочная набережная и пляж Чалыш, лагуна Олюдениза и десятки вилл с бассейном в соснах Оваджика.',
      en: 'The coast’s most versatile base: beachfront sunsets in Çalış, iconic Blue Lagoon in Ölüdeniz, and quiet pool villas up in Ovacık pines.',
      de: 'Vielseitigster Ausgangspunkt: Promenade von Çalış, Blaue Lagune Ölüdeniz & ruhige Poolvillen in Ovacık.',
      tr: 'Bölgenin en çok tercih edilen merkezi: Çalış gün batımı, Ölüdeniz lagünü ve Ovacık orman içi havuzlu villalar.',
    },
    bestFormats: {
      ru: 'Бутик-отели 4★, апарт-отели у моря, семейные виллы',
      en: '4★ boutique hotels, beach apartments, family pool villas',
      de: '4★ Boutique-Hotels, Apartments, Familienvillen',
      tr: 'Butik oteller, sahil apartları ve aile villaları',
    },
    pricePerNightEur: {
      ru: '€50–€140/ночь (отели) · €220+ виллы',
      en: '€50–€140/night (hotels) · €220+ villas',
      de: '50–140 €/Nacht (Hotels) · Villen ab 220 €',
      tr: '€50–€140/gece (otel) · €220+ villa',
    },
  },
  {
    id: 'sarigerme',
    queryName: 'Sarigerme',
    name: {
      ru: 'Сарыгерме и Даламан',
      en: 'Sarıgerme & Dalaman Coast',
      de: 'Sarıgerme & Dalaman-Küste',
      tr: 'Sarıgerme ve Dalaman Kıyısı',
    },
    transferFromDlm: {
      ru: '15–20 мин от DLM (14 км)',
      en: '15–20 min from DLM (14 km)',
      de: '15–20 Min. ab DLM (14 km)',
      tr: 'DLM Havalimanına 15–20 dk',
    },
    vibe: {
      ru: 'Эпицентр крупных пляжных резортов 5★ Ultra All-Inclusive (Hilton Dalaman, TUI Blue) прямо на широком песчаном берегу с пологим входом.',
      en: 'Home to the region’s large 5★ Ultra All-Inclusive beachfront resorts (Hilton Dalaman, TUI Blue) along a wide, flat sandy beach.',
      de: 'Zentrum für große 5★ Ultra-All-Inclusive-Strandresorts (Hilton, TUI Blue) am breiten Sandstrand.',
      tr: 'Geniş kum plajlarıyla 5★ Ultra Her Şey Dahil büyük tatil köylerinin ve çocuk dostu tesislerin kalbi.',
    },
    bestFormats: {
      ru: '5★ Ultra All-Inclusive, отдых с малышами и ранний прилёт',
      en: '5★ All-Inclusive resorts, family beach clubs, short transfers',
      de: '5★ All-Inclusive-Resorts, Familienurlaub, ultrakurzer Transfer',
      tr: '5★ Her Şey Dahil oteller ve çocuklu aile tatilleri',
    },
    pricePerNightEur: {
      ru: '€170–€340/ночь (All-Inclusive 5★)',
      en: '€170–€340/night (5★ All-Inclusive)',
      de: '170–340 €/Nacht (5★ All-Inclusive)',
      tr: '€170–€340/gece (5★ Her Şey Dahil)',
    },
  },
  {
    id: 'gocek',
    queryName: 'Gocek',
    name: {
      ru: 'Гёджек (яхтенный бутик-курорт)',
      en: 'Göcek (Marina & Luxury Boutique)',
      de: 'Göcek (Marina- & Boutique-Ort)',
      tr: 'Göcek (Marina ve Lüks Butik)',
    },
    transferFromDlm: {
      ru: '20 мин от DLM (22 км)',
      en: '20 min from DLM (22 km)',
      de: '20 Min. ab DLM (22 km)',
      tr: 'DLM Havalimanına 20 dk',
    },
    vibe: {
      ru: 'Никаких высотных отелей и шумных дискотек: стильные бутик-отели и апартаменты перед посадкой на яхту среди сосен и 6 марин.',
      en: 'Zero mega-resorts or loud clubs: refined 2-story boutique hotels and yacht-crew suites tucked beside six Mediterranean marinas.',
      de: 'Keine Bettenburgen: stilvolle Boutique-Hotels und ruhige Marina-Suites direkt vor dem Yachttörn.',
      tr: 'Çok katlı oteller olmadan yat marinaları ve çam ormanları arasında seçkin butik otel konaklaması.',
    },
    bestFormats: {
      ru: 'Бутик-отели 4–5★, виллы перед/после чартера яхт',
      en: 'Adults-only boutique hotels, pre/post-sailing nights',
      de: 'Boutique-Hotels, Übernachtungen vor/nach Yachtcharter',
      tr: 'Butik oteller ve tekne turu öncesi/sonrası konaklama',
    },
    pricePerNightEur: {
      ru: '€110–€280/ночь',
      en: '€110–€280/night',
      de: '110–280 €/Nacht',
      tr: '€110–€280/gece',
    },
  },
  {
    id: 'marmaris',
    queryName: 'Marmaris',
    name: {
      ru: 'Мармарис, Ичмелер и Селимие',
      en: 'Marmaris, İçmeler & Selimiye',
      de: 'Marmaris, İçmeler & Selimiye',
      tr: 'Marmaris, İçmeler ve Selimiye',
    },
    transferFromDlm: {
      ru: '1 ч 20 мин – 1 ч 50 мин от DLM',
      en: '1 hr 20 min – 1 hr 50 min from DLM',
      de: '1 Std. 20 Min. – 1 Std. 50 Min. ab DLM',
      tr: 'DLM Havalimanına ~1,5 saat',
    },
    vibe: {
      ru: 'Большой выбор отелей вдоль променада Мармариса и тихие бухты полуострова Бозбурун (Селимие / Орхание) с деревянными пирсами у воды.',
      en: 'Lively resort strip in central Marmaris/İçmeler vs. serene stone-jetty boutique inns in Selimiye & Orhaniye.',
      de: 'Lebendige Strandhotels in Marmaris/İçmeler oder idyllische Holzsteg-Boutiquehotels in Selimiye.',
      tr: 'Marmaris/İçmeler’de hareketli sahil otelleri veya Selimiye/Bozburun’da sakin koy butik otelleri.',
    },
    bestFormats: {
      ru: 'Курортные 4–5★ в Мармарисе; камерные отели у моря в Селимие',
      en: '4–5★ beach resorts in town; peaceful boutique hideaways in Selimiye',
      de: '4–5★ Strandhotels in der Stadt; ruhige Geheimtipps auf Bozburun',
      tr: 'Şehirde 4–5★ tesisler; Selimiye’de denize sıfır sakin pansiyon/butikler',
    },
    pricePerNightEur: {
      ru: '€65–€190/ночь',
      en: '€65–€190/night',
      de: '65–190 €/Nacht',
      tr: '€65–€190/gece',
    },
  },
  {
    id: 'dalyan',
    queryName: 'Dalyan',
    name: {
      ru: 'Дальян и озеро Кёйджегиз',
      en: 'Dalyan & Köyceğiz Lake',
      de: 'Dalyan & Köyceğiz-See',
      tr: 'Dalyan ve Köyceğiz',
    },
    transferFromDlm: {
      ru: '30–35 мин от DLM (28 км)',
      en: '30–35 min from DLM (28 km)',
      de: '30–35 Min. ab DLM (28 km)',
      tr: 'DLM Havalimanına 30–35 dk',
    },
    vibe: {
      ru: 'Атмосферные семейные отели с бассейнами среди гранатовых садов с видом на скальные гробницы и неспешной дорогой на лодках до пляжа Изтузу.',
      en: 'Intimate garden boutique stays overlooking Kaunos cliff tombs, with relaxed river-boat hops down to İztuzu Turtle Beach.',
      de: 'Grüne Garten-Boutiquehotels mit Blick auf die Felsengräber und Flussbooten zum Schildkrötenstrand.',
      tr: 'Nar bahçeleri içinde antik kaya mezarları manzaralı sakin aile işletmeleri ve nehir kıyısı butik oteller.',
    },
    bestFormats: {
      ru: 'Уютные отели на 10–25 номеров и виллы в саду',
      en: 'Small family-run boutique stays & garden villas',
      de: 'Kleine Boutiquehotels & Garten-Villen',
      tr: 'Bahçeli butik oteller ve müstakil tatil evleri',
    },
    pricePerNightEur: {
      ru: '€55–€120/ночь',
      en: '€55–€120/night',
      de: '55–120 €/Nacht',
      tr: '€55–€120/gece',
    },
  },
  {
    id: 'kas',
    queryName: 'Kas',
    name: {
      ru: 'Каш и Калкан (скальные террасы)',
      en: 'Kaş & Kalkan (Cliffside Villas & Boutique)',
      de: 'Kaş & Kalkan (Steilküste & Villen)',
      tr: 'Kaş ve Kalkan (Yamaç Villaları & Butikler)',
    },
    transferFromDlm: {
      ru: '1 ч 45 мин – 2 ч 10 мин от DLM',
      en: '1 hr 45 min – 2 hr 10 min from DLM',
      de: '1 Std. 45 Min. – 2 Std. 10 Min. ab DLM',
      tr: 'DLM Havalimanına ~2 saat',
    },
    vibe: {
      ru: 'Никакого All-Inclusive и песчаных пляжей у отеля: панорамные бутик-отели с платформами у моря в Каше и роскошные инфинити-виллы в Калкане.',
      en: 'Zero mass-market All-Inclusive: dramatic cliffside sea-platform hotels in bohemian Kaş and architectural infinity villas in Kalkan.',
      de: 'Kein Massentourismus: stylische Boutique-Hotels über dem Meer in Kaş & Luxusvillen in Kalkan.',
      tr: 'Kitle turizminden uzak bohem butik oteller, kayalık deniz platformları ve Kalkan’ın manzaralı villaları.',
    },
    bestFormats: {
      ru: 'Панорамные бутик-отели (adults mostly), частные виллы с бассейном',
      en: 'Sea-deck boutique hotels & private infinity-pool villas',
      de: 'Meerblick-Boutiquehotels & Infinity-Pool-Villen',
      tr: 'Manzaralı butik oteller ve özel havuzlu balayı/aile villaları',
    },
    pricePerNightEur: {
      ru: '€85–€220/ночь (бутик) · €260+ виллы',
      en: '€85–€220/night (boutique) · €260+ villas',
      de: '85–220 €/Nacht (Boutique) · Villen ab 260 €',
      tr: '€85–€220/gece (butik) · €260+ villa',
    },
  },
];

export const STAY_FORMATS: StayFormatCard[] = [
  {
    id: 'apartment',
    badge: {
      ru: 'САМОСТОЯТЕЛЬНО • ОТ €50',
      en: 'SELF-CATERING • FROM €50',
      de: 'APARTMENTS • AB 50 €',
      tr: 'APART & DAİRE • €50+',
    },
    title: {
      ru: 'Апартаменты и апарт-отели (1+1 / 2+1)',
      en: 'Apartments & Apart-Hotels (1+1 / 2+1)',
      de: 'Ferienwohnungen & Aparthotels',
      tr: 'Apart Oteller ve Kısa Dönem Daireler',
    },
    avgNightEur: 65,
    description: {
      ru: 'Своя кухня, стиральная машина и близость к рыбным/фермерским рынкам (Чалыш, Даламан, Дальян).',
      en: 'Private kitchen, laundry & walking access to local markets in Çalış, Fethiye or Dalyan.',
      de: 'Eigene Küche & Nähe zu lokalen Wochenmärkten in Çalış oder Dalyan.',
      tr: 'Kendi mutfağınızla yerel pazarlara yürüme mesafesinde ekonomik konaklama.',
    },
    watchOut: {
      ru: 'Проверяйте наличие номера лицензии Минтуризма (Закон №7464) при аренде частной квартиры менее чем на 100 дней.',
      en: 'Ensure short-term private flats show a Law 7464 Tourism Rental Permit.',
      de: 'Achten Sie bei Privatwohnungen auf die Lizenznummer nach Gesetz Nr. 7464.',
      tr: 'Bireysel dairelerde 7464 sayılı Turizm Amaçlı Kiralama İzin Belgesi numarasını kontrol edin.',
    },
  },
  {
    id: 'boutique',
    badge: {
      ru: 'АТМОСФЕРА • €95–€180',
      en: 'CHARACTER & B&B • €95–€180',
      de: 'BOUTIQUE • 95–180 €',
      tr: 'BUTİK OTELLER • €95–€180',
    },
    title: {
      ru: 'Бутик-отели 4★ с завтраком (Kahvaltı)',
      en: '4★ Boutique Hotels with Breakfast',
      de: '4★ Boutique-Hotels inkl. Frühstück',
      tr: 'Kahvaltılı 4★ Butik Oteller',
    },
    avgNightEur: 120,
    description: {
      ru: 'Лучший выбор для активных поездок по бухтам и ресторанам — турецкий завтрак включён, а на ужин вы не привязаны к отелю.',
      en: 'Best sweet spot when exploring beaches and tavernas freely without paying for unused hotel buffets.',
      de: 'Ideal, um tagsüber Buchten zu entdecken und abends authentische Lokale zu testen.',
      tr: 'Gün boyu koyları gezip akşam yerel restoranlarda yemek isteyenler için en dengeli seçenek.',
    },
    watchOut: {
      ru: 'В Каше, Гёджеке и Селимие лучшие бутик-отели имеют по 12–25 номеров и уходят на лето за 3–5 месяцев.',
      en: 'Small 12–25 room gems in Kaş & Selimiye book out 3–5 months ahead for summer.',
      de: 'Kleine Häuser in Kaş & Selimiye sind im Sommer Monate im Voraus ausgebucht.',
      tr: 'Kaş ve Selimiye’deki az odalı butik tesisler yaz için aylar öncesinden dolar.',
    },
  },
  {
    id: 'resort_ai',
    badge: {
      ru: 'СЕМЕЙНЫЙ ФОРМАТ • €190–€350',
      en: 'RESORTS • €190–€350',
      de: 'ALL-INCLUSIVE • 190–350 €',
      tr: 'HER ŞEY DAHİL • €190–€350',
    },
    title: {
      ru: '5★ Курортные резорты Ultra All-Inclusive',
      en: '5★ Ultra All-Inclusive Beach Resorts',
      de: '5★ Ultra-All-Inclusive-Resorts',
      tr: '5★ Ultra Her Şey Dahil Tatil Köyleri',
    },
    avgNightEur: 235,
    description: {
      ru: 'Первая линия, аквапарки, детские клубы и питание 24 часа в Сарыгерме, Фетхие (Ликия/Хиллсайд) и Мармарисе.',
      en: 'Beachfront private bays, waterparks, kids clubs & 24h dining in Sarıgerme, Fethiye, and Marmaris.',
      de: 'Direkte Strandlage, Aquaparks & Kinderclubs in Sarıgerme, Fethiye oder Marmaris.',
      tr: 'Sarıgerme, Fethiye ve Marmaris’te özel plajlı, çocuk kulüplü tam kapsamlı tatil köyleri.',
    },
    watchOut: {
      ru: 'На месте у стойки резорты стоят на 20–40% дороже раннего онлайн-бронирования.',
      en: 'Walk-in rack rates run 20–40% higher than early-bird online portals.',
      de: 'Vor-Ort-Preise an der Rezeption liegen meist deutlich über Online-Tarifen.',
      tr: 'Kapı fiyatları çevrimiçi erken rezervasyon tarifelerine göre çok daha yüksektir.',
    },
  },
  {
    id: 'villa',
    badge: {
      ru: 'КОМПАНИИ 4–8 ЧЕЛ. • €240+',
      en: 'PRIVATE VILLAS • €240+',
      de: 'PRIVATVILLEN • AB 240 €',
      tr: 'ÖZEL HAVUZLU VİLLA • €240+',
    },
    title: {
      ru: 'Частные виллы с бассейном (отпуск 5–21 дн.)',
      en: 'Private Pool Villas (Holiday Stays)',
      de: 'Privatvillen mit Pool (Urlaub)',
      tr: 'Kısa Dönem Özel Havuzlu Villalar',
    },
    avgNightEur: 280,
    description: {
      ru: 'Свой бассейн, барбекю и панорама гор/моря в Оваджике, Калкане, Гёджеке или Дальяне — при делении на 4–6 человек выходит по цене 4★ номера.',
      en: 'Private pool, BBQ terrace & mountain/sea panoramas in Ovacık, Kalkan or Dalyan — cost-effective for 4–8 guests.',
      de: 'Eigener Pool & Privatsphäre in Ovacık, Kalkan oder Dalyan — ideal für Familien/Freunde.',
      tr: 'Ovacık, Kalkan veya Dalyan’da 4–8 kişilik gruplar için kişi başı otelden avantajlı özel villalar.',
    },
    watchOut: {
      ru: 'Для безопасности и соблюдения Закона №7464 проверяйте номер TÜRSAB продавца и документы виллы.',
      en: 'Always verify TÜRSAB agency registration & Law 7464 permit before sending deposits.',
      de: 'Immer TÜRSAB-Registrierung und Vermietungslizenz prüfen vor Anzahlung.',
      tr: 'Kapora öncesi mutlaka TÜRSAB belge numarasını ve Turizm İzin Belgesini doğrulayın.',
    },
  },
];

export const HOTEL_GATEWAYS: HotelGatewayCard[] = [
  {
    id: 'otelz',
    worksInTurkeyNoVpn: true,
    acceptsRuCards: true,
    badge: {
      ru: 'ТУРЦИЯ БЕЗ VPN • ЗАКОН №1618',
      en: 'INSIDE TURKEY (NO VPN) • PAY AT HOTEL',
      de: 'IN DER TÜRKEI (OHNE VPN) • VOR ORT ZAHLEN',
      tr: 'TÜRKİYE İÇİ YASAL • OTELDE ÖDEME',
    },
    name: 'Otelz.com',
    domain: 'otelz.com',
    description: {
      ru: 'Официальный турецкий портал, полностью легально работающий с турецких IP (когда Booking.com заблокирован без VPN). Главный плюс — бронь без карты и оплата при заселении.',
      en: 'Turkey’s leading domestic platform complying with Law No. 1618 — works smoothly inside Turkey without VPN and supports "Pay at Check-in" with zero card block.',
      de: 'Legale türkische Plattform gemäß Gesetz Nr. 1618 — funktioniert vor Ort ohne VPN und bietet Zahlung direkt im Hotel.',
      tr: '1618 sayılı TÜRSAB mevzuatına tam uyumlu yerli platform: ön ödemesiz ve otelde ödeme seçenekleriyle Türkiye içinden sorunsuz çalışır.',
    },
    tip: {
      ru: 'Оптимально, если вы уже прилетели в Даламан и продлеваете поездку или меняете отель на месте.',
      en: 'Ideal once you have landed in Dalaman and want to book extra nights on the road.',
      de: 'Perfekt vor Ort in Dalaman bei spontaner Verlängerung.',
      tr: 'Dalaman’a geldikten sonra yerinde ekstra gece veya yeni otel eklemek için en pratik yoldur.',
    },
  },
  {
    id: 'ostrovok',
    worksInTurkeyNoVpn: true,
    acceptsRuCards: true,
    badge: {
      ru: 'КАРТЫ РФ / «МИР» И БЕЗ VPN',
      en: 'GLOBAL / RU CARDS • NO VPN',
      de: 'ZENHOTELS • WELTWEIT',
      tr: 'OSTROVOK / ZENHOTELS',
    },
    name: 'Ostrovok / Zenhotels',
    domain: 'ostrovok.ru',
    description: {
      ru: 'Надёжное бронирование турецких отелей 4–5★ и апартаментов с оплатой обычными российскими картами «Мир»/Visa/Mastercard (для RU) либо зарубежными картами (через Zenhotels).',
      en: 'Strong coastal hotel & apartment inventory with transparent final pricing and clean support across Turkey without VPN hurdles.',
      de: 'Stabiles Hotel- & Apartment-Angebot an der Lykischen Küste ohne VPN-Sperren.',
      tr: 'Kıyı şeridindeki otel ve apartlar için net toplam fiyatlar ve kolay çevrimiçi rezervasyon.',
    },
    tip: {
      ru: 'Выручает туристов из РФ, у которых нет зарубежной банковской карты.',
      en: 'Key backup option when paying with Russian-issued bank cards.',
      de: 'Besonders praktisch für Reisende ohne internationale Kreditkarte.',
      tr: 'Özellikle yabancı konuklar için farklı kart seçenekleriyle ödeme kolaylığı sunar.',
    },
  },
  {
    id: 'tripcom',
    worksInTurkeyNoVpn: true,
    acceptsRuCards: true,
    badge: {
      ru: 'БЕЗ VPN • КАРТЫ РФ И МИРА',
      en: 'NO VPN • INSTANT APP RATES',
      de: 'OHNE VPN • STABILE APP-PREISE',
      tr: 'VPN GEREKTİRMEZ • GÜÇLÜ FİYAT',
    },
    name: 'Trip.com',
    domain: 'trip.com',
    description: {
      ru: 'Крупный мировой агрегатор, который без блокировок открывается и за пределами Турции, и внутри страны. Принимает как иностранные карты / Apple Pay, так и карты РФ (в т.ч. «Мир»/СБП).',
      en: 'Global booking giant working seamlessly both inside Turkey without VPN and abroad, frequently offering competitive 5★ resort rates.',
      de: 'Weltweiter Riese ohne Türkei-Sperre mit oft sehr guten Raten für 5★-Resorts.',
      tr: 'Hem Türkiye içinden VPN olmadan hem yurt dışından erişilebilen, sıkça kampanyalı 5★ otel sunan platform.',
    },
    tip: {
      ru: 'Удобно сравнивать цену одного и того же 5★ резортов в Сарыгерме с Booking и Otelz.',
      en: 'Compare Trip.com resort prices side-by-side against Otelz & Booking.',
      de: 'Lohnt den Preisvergleich bei 5★-Anlagen in Sarıgerme & Marmaris.',
      tr: 'Sarıgerme ve Marmaris 5★ otel fiyatlarını Otelz ile kıyaslarken avantajlı çıkabilir.',
    },
  },
  {
    id: 'booking',
    worksInTurkeyNoVpn: false,
    acceptsRuCards: false,
    badge: {
      ru: 'ИЗ-ЗА ГРАНИЦЫ (ДО ПОЕЗДКИ)',
      en: 'OUTSIDE TURKEY • LARGEST CHOICE',
      de: 'AUS DACH / AUSLAND • RIESIGE AUSWAHL',
      tr: 'YURT DIŞINDAN • EN GENİŞ PORTFÖY',
    },
    name: 'Booking.com',
    domain: 'booking.com',
    description: {
      ru: 'Крупнейшая в мире база бутик-отелей Каша, Гёджека и Фетхие с бесплатной отменой — но из самой Турции (с турецких IP/SIM) сайт закрыт судом по закону №1618, бронируйте до вылета.',
      en: 'Unmatched inventory of boutique hotels in Kaş, Göcek, and Fethiye with Genius perks — remember Turkish courts block domestic hotel searches from local Turkish IP addresses.',
      de: 'Größte Auswahl an Boutique-Hotels in Kaş, Göcek & Fethiye — jedoch vor Abflug buchen, da innerhalb der Türkei für Inlandshotels gesperrt.',
      tr: 'Yurt dışından erişen kullanıcılar için Kaş, Göcek ve Fethiye’de en geniş butik otel ağı (Türkiye IP’sinden yurt içi aramalar kısıtlıdır).',
    },
    tip: {
      ru: 'Если нужно забронировать внутри Турции без VPN — используйте соседний Otelz.com или Trip.com.',
      en: 'Already in Turkey? Switch to Otelz.com or Trip.com instead.',
      de: 'Schon vor Ort in der Türkei? Dann Otelz.com oder Trip.com wählen.',
      tr: 'Türkiye içindeyseniz Otelz.com veya Trip.com üzerinden devam edin.',
    },
  },
];

export const HOTELS_FAQS: HotelsFaq[] = [
  {
    id: 'faq-booking-turkey-block',
    question: {
      ru: 'Почему Booking.com не показывает турецкие отели, когда я уже прилетел в Даламан?',
      en: 'Why does Booking.com stop showing Turkish hotels once I connect to Wi-Fi or SIM in Dalaman?',
      de: 'Warum zeigt Booking.com keine türkischen Hotels mehr an, sobald ich in Dalaman bin?',
      tr: 'Türkiye içindeyken Booking.com üzerinden yurt içi oteller neden görünmüyor?',
    },
    answer: {
      ru: 'С 2017 года по иску Ассоциации турецких турагентств TÜRSAB (Закон №1618) турецкий суд запретил Booking.com предлагать отели внутри Турции пользователям с турецких IP-адресов. За пределами Турции сайт работает обычно, а уже внутри страны легально и без VPN удобнее всего бронировать через Otelz.com (официальный турецкий аналог с оплатой на ресепшне), Trip.com или Островок.',
      en: 'Following a 2017 Turkish court ruling under TÜRSAB Law No. 1618, Booking.com disables reservations for Turkish hotels when accessed from Turkish IP addresses. While abroad it works normally; once inside Turkey, use local-compliant Otelz.com (pay at hotel), Trip.com, or Zenhotels with zero VPN required.',
      de: 'Seit 2017 sperrt ein türkisches Gerichtsurteil (Gesetz Nr. 1618) Inlandsbuchungen auf Booking.com für türkische IP-Adressen. Vor Ort nutzen Sie einfach Otelz.com (Bezahlung im Hotel), Trip.com oder Zenhotels.',
      tr: '2017 TÜRSAB mahkeme kararı gereği Booking.com, Türkiye IP adreslerinden yurt içi otel rezervasyonlarına kapalıdır. Türkiye içindeyken Otelz.com veya Trip.com sorunsuz çalışır.',
    },
  },
  {
    id: 'faq-ru-cards-hotels',
    question: {
      ru: 'Как сейчас проще всего оплатить отель в Фетхие или Мармарисе российской картой?',
      en: 'Which hotel platforms support non-Western cards vs. Western Visa/Mastercard in 2026?',
      de: 'Welche Zahlungsmittel funktionieren bei Hotelbuchungen rund um Dalaman?',
      tr: 'Yabancı misafirler otel rezervasyonlarında hangi ödeme seçeneklerini kullanabilir?',
    },
    answer: {
      ru: 'Если у вас только российская карта («Мир», российские Visa/Mastercard) или СБП — надёжнее всего бронировать через Ostrovok.ru или Trip.com, либо выбирать на Otelz.com тарифы «Оплата при заселении» (тогда на месте в отеле рассчитываетесь наличными EUR/USD/лирами). Зарубежные карты принимают все 4 площадки.',
      en: 'International Visa/Mastercard/Apple Pay work smoothly on Booking.com, Trip.com, Zenhotels, and Otelz. Guests carrying Russian bank cards can pay online via Ostrovok/Trip.com or select "Pay at Check-in" on Otelz to settle in cash upon arrival.',
      de: 'EU/DACH-Karten funktionieren überall; auf Otelz.com lässt sich zudem bei vielen Häusern bar/per Karte erst beim Check-in zahlen.',
      tr: 'Uluslararası kartlar tüm platformlarda geçerlidir; ayrıca Otelz.com üzerinden ön ödemesiz, tesiste ödeme seçeneği de bulunabilir.',
    },
  },
  {
    id: 'faq-all-inclusive-vs-boutique',
    question: {
      ru: 'Где лучше брать «Всё включено» (All-Inclusive), а где бутик-отель только с завтраком?',
      en: 'Where should I pick an All-Inclusive resort vs. a Boutique Hotel with breakfast?',
      de: 'Wo lohnt sich All-Inclusive und wo besser ein Boutique-Hotel mit Frühstück?',
      tr: 'Nerede Her Şey Dahil tatil köyü, nerede sadece kahvaltılı butik otel tercih edilmeli?',
    },
    answer: {
      ru: 'Если хотите пляжный формат «отель-бассейн-детский клуб-еда 24/7» в 15 минутах от аэропорта — выбирайте Сарыгерме, Ликию/Олюдениз или крупные курорты Мармариса. А вот в Гёджеке, Дальяне и Каше All-Inclusive практически нет: сюда едут ради атмосферы городка, ужинов в рыбных тавернах у воды и морских прогулок, поэтому там оптимальны бутик-отели на завтраках (BB).',
      en: 'Choose 5★ All-Inclusive in Sarıgerme, Ölüdeniz, or Marmaris if traveling with kids and staying largely onsite. In Göcek, Dalyan, and Kaş, mass All-Inclusive essentially does not exist—travelers pick Bed & Breakfast boutique stays so they can explore harborside restaurants freely.',
      de: '5★ All-Inclusive passt perfekt für Sarıgerme und große Anlagen bei Marmaris/Fethiye. In Göcek, Dalyan und Kaş gibt es kaum All-Inclusive — dort genießt man Boutique-Hotels (ÜF) und abendliche Tavernen.',
      tr: 'Sarıgerme ve büyük Marmaris/Fethiye tesisleri Her Şey Dahil aile tatili için; Göcek, Dalyan ve Kaş ise kahvaltılı butik otel + akşam yerel restoran deneyimi için idealdir.',
    },
  },
  {
    id: 'faq-villa-7464',
    question: {
      ru: 'На что обратить внимание при снятии частной виллы с бассейном на 1–2 недели?',
      en: 'What must I check before renting a private holiday villa in Ovacık, Kalkan or Dalyan?',
      de: 'Worauf sollte man bei der Miete einer Ferienvilla mit Pool achten?',
      tr: '1–2 haftalık özel havuzlu tatil villası kiralarken nelere dikkat edilmeli?',
    },
    answer: {
      ru: 'Во-первых, проверьте, включены ли финальная уборка, электричество/вода (иногда в дорогих виллах летом выставляют лимит по счётчику) и обогрев бассейна (актуально в апреле, мае и октябре). Во-вторых, для вашей безопасности выбирайте виллу через официальное турецкое агентство с номером TÜRSAB и разрешением на туристическую аренду по Закону №7464.',
      en: 'Confirm whether final cleaning, summer AC electricity caps, and pool heating (crucial in Apr–May and Oct) are included. Also verify the broker holds a TÜRSAB agency number and Law 7464 tourism permit to avoid mid-holiday municipal closures.',
      de: 'Klären Sie vorab Endreinigung, Stromlimits für Klimaanlagen sowie Poolheizung (wichtig im April/Mai/Oktober) und prüfen Sie die TÜRSAB-Lizenz der Agentur.',
      tr: 'Son temizlik, elektrik/su limiti ve bahar aylarında havuz ısıtmasının fiyata dahil olup olmadığını sorun; ayrıca acentenin TÜRSAB belgesini ve villanın 7464 ruhsatını teyit edin.',
    },
  },
  {
    id: 'faq-long-stay-difference',
    question: {
      ru: 'Чем этот раздел отличается от «Недвижимость: покупка и долгосрочная аренда»?',
      en: 'How does this page differ from the Real Estate (Buy & Long-Term Rent) hub?',
      de: 'Wie unterscheidet sich diese Seite vom Immobilien-Bereich?',
      tr: 'Bu sayfa ile Emlak (Satın Alma ve Uzun Dönem Kiralama) sayfası arasındaki fark nedir?',
    },
    answer: {
      ru: 'Здесь собрано всё для туристического проживания на 2–30 ночей (отели, апарт-отели, отпускные виллы, закон №1618, Otelz/Trip.com/Booking). Если вам нужна квартира или дом на зимовку/год (от 101 дня, нотариальный контракт, депозиты, айдат) или покупка недвижимости с ВНЖ — переходите в раздел «Недвижимость» (/services/real-estate).',
      en: 'This hub covers short holiday stays (2–30 nights across hotels, resorts, and vacation villas). If you are relocating or wintering for 1–12+ months (notarized leases, deposits, Aidat, or buying property for $200k İkamet), switch to our Real Estate hub (/services/real-estate).',
      de: 'Hier geht es um Urlaubsunterkünfte für 2–30 Nächte. Für Jahresmieten, Überwintern mit Notarvertrag oder Immobilienkauf wechseln Sie in unseren Bereich „Immobilien“ (/services/real-estate).',
      tr: 'Bu bölüm 2–30 gecelik tatil amaçlı otel, apart ve villa konaklamaları içindir. 100 günden uzun dönem kiralama veya ev satın alma için Emlak rehberimize (/services/real-estate) geçebilirsiniz.',
    },
  },
];
