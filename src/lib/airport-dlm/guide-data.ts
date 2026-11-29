import type {
  AirlineWave,
  AirportFaq,
  AirportPhrase,
  LocaleCode,
  ScenarioStep,
  ScenarioTabId,
  TerminalServiceCard,
} from './types';

// SOURCE [28.11.2026]: Практика терминалов T1/T2, бесплатный Wi-Fi 240 мин, киоски кода без SMS, обмен валют, Tax Free и двойной досмотр — YDA Dalaman Airport (URL: https://www.dalamanhavalimani.com и https://www.dalamanairport.aero/en/)
export const SCENARIO_STEPS: Record<ScenarioTabId, ScenarioStep[]> = {
  arrival_t2: [
    {
      id: 't2-1',
      stepNo: '01',
      title: {
        ru: 'Паспортный контроль и выдача багажа (Уровень прилёта T2)',
        en: 'Passport Control & Baggage Claim (T2 Arrivals Level)',
        de: 'Passkontrolle & Gepäckausgabe (T2 Ankunftsebene)',
        tr: 'Pasaport Kontrolü ve Bagaj Alımı (T2 Gelen Yolcu)',
      },
      detail: {
        ru: 'Международный терминал T2 (2018 г.) компактный и светлый: путь от телетрапа до багажных лент обычно занимает 15–30 минут даже в летние волны чартеров.',
        en: 'Opened in 2018, International T2 is airy and compact: walking from the jet bridge through passport booths to baggage carousels typically takes 15–30 minutes.',
        de: 'Das moderne Terminal T2 (2018) ist übersichtlich: Vom Gate über die Passkontrolle zum Gepäckband dauert es meist nur 15–30 Minuten.',
        tr: '2018’de açılan Dış Hatlar T2 oldukça ferahtır; uçaktan bagaj bantlarına geçiş yaz yoğunluğunda bile genellikle 15–30 dakika sürer.',
      },
      badge: {
        ru: '15–30 мин',
        en: '15–30 min',
        de: '15–30 Min.',
        tr: '15–30 dk',
      },
    },
    {
      id: 't2-2',
      stepNo: '02',
      title: {
        ru: 'Wi-Fi 240 минут бесплатно (даже без SMS в роуминге)',
        en: 'Free 240-Minute Wi-Fi (Even Without Roaming SMS)',
        de: '240 Min. kostenloses WLAN (auch ohne Roaming-SMS)',
        tr: '240 Dakika Ücretsiz Wi-Fi (SMS Olmadan da)',
      },
      detail: {
        ru: 'Подключайтесь к сети «DLM free Wi-Fi». Если ваш телефон не принимает SMS в роуминге, отсканируйте загранпаспорт в белом инфокиоске в зоне прилёта — он распечатает талон с кодом доступа.',
        en: 'Join "DLM free Wi-Fi". If your phone cannot receive roaming SMS, scan your passport at the white Wi-Fi info kiosks in the arrivals hall to print an instant access code.',
        de: 'Wählen Sie „DLM free Wi-Fi“. Kommt keine Roaming-SMS an, scannen Sie Ihren Pass am Info-Kiosk in der Ankunftshalle für einen gedruckten Zugangscode.',
        tr: '“DLM free Wi-Fi” ağına bağlanın. SMS alamıyorsanız gelen yolcu salonundaki bilgi kioskunda pasaportunuzu okutup anında şifre fişi alabilirsiniz.',
      },
      highlight: 'tip',
    },
    {
      id: 't2-3',
      stepNo: '03',
      title: {
        ru: 'Ловушка обменников и туристических SIM-карт в зале прилёта',
        en: 'Currency Booth & Airport SIM Card Markup Trap',
        de: 'Falle bei Wechselstuben & Flughafen-SIM-Karten',
        tr: 'Döviz Bürosu ve Havalimanı SIM Kart Tuzağı',
      },
      detail: {
        ru: 'Курс обмена валюты и цены на стойках Turkcell / Vodafone / Türk Telekom внутри аэропорта ощутимо хуже городских. Поменяйте максимум 20–30 € на мелкие расходы (или снимите лиры в банкомате) — либо заранее активируйте цифровую eSIM перед вылетом.',
        en: 'Airport exchange spreads and Turkcell/Vodafone/Türk Telekom tourist SIM packs carry steep markups. Swap just €20–30 / £20–30 (or use an ATM) for immediate coffee and bus fare — or install a digital eSIM before flying.',
        de: 'Wechselkurse und SIM-Pakete von Turkcell/Vodafone im Terminal sind deutlich teurer als in der Stadt. Tauschen Sie maximal 20–30 € für den Start oder nutzen Sie vorab eine eSIM.',
        tr: 'Terminaldeki döviz kurları ve operatör stantlarındaki turist SIM paketleri şehir merkezine göre pahalıdır. İlk ihtiyaç için sadece 20–30 € bozdurun veya uçuş öncesi eSIM alın.',
      },
      highlight: 'warning',
    },
    {
      id: 't2-4',
      stepNo: '04',
      title: {
        ru: 'Выход на улицу: такси/авто справа, автобусы Muttaş — пешком 3–5 мин к T1',
        en: 'Stepping Outside: Taxis & Rentals at Curb, Muttaş Buses 3–5 Min Walk to T1',
        de: 'Ausgang: Taxis & Mietwagen direkt vor T2, Busse 3–5 Min. zu Fuß vor T1',
        tr: 'Çıkış: Taksi ve Kiralama Kapıda, Muttaş/Havaş 3–5 Dk Yürüme (T1)',
      },
      detail: {
        ru: 'Прямо напротив выхода из T2 стоят жёлтые такси кооператива и встречающие с табличками трансферов. Если едете на шаттле Muttaş или Havaş — поверните направо и пройдите 3–5 минут по ровному тротуару ко входу Внутреннего терминала T1.',
        en: 'Yellow cooperative taxis and pre-booked transfer drivers wait directly outside T2. Heading for a Muttaş/Havaş shuttle? Turn right outside the doors and walk 3–5 minutes along the flat sidewalk to Domestic T1.',
        de: 'Direkt vor T2 warten gelbe Kooperativ-Taxis und Transfer-Fahrer. Für Muttaş/Havaş rechts halten und 3–5 Min. eben zum Inlandsterminal T1 gehen.',
        tr: 'T2 çıkışında sarı taksiler ve transfer karşılamacıları bekler. Muttaş/Havaş otobüsleri için çıkıştan sağa dönüp düz kaldırımdan 3–5 dk yürüyerek T1 önüne geçin.',
      },
      highlight: 'action',
    },
  ],
  arrival_t1: [
    {
      id: 't1-1',
      stepNo: '01',
      title: {
        ru: 'Быстрый выход без паспортного контроля (10–15 мин)',
        en: 'Fast Domestic Exit With Zero Passport Queues (10–15 min)',
        de: 'Schneller Inlandsausgang ohne Passkontrolle (10–15 Min.)',
        tr: 'Pasaport Sırası Olmadan Hızlı Çıkış (10–15 dk)',
      },
      detail: {
        ru: 'При перелёте внутренним рейсом (Turkish Airlines из IST, Pegasus или AJet из SAW / ESB) вы забираете чемодан и выходите из компактного терминала T1 буквально за 10–15 минут.',
        en: 'Landing on a domestic hop (Turkish Airlines from IST, Pegasus or AJet from SAW / ESB), you skip passport control and walk out of T1 in 10–15 minutes.',
        de: 'Bei Inlandsflügen (THY ab IST, Pegasus/AJet ab SAW/ESB) entfällt die Passkontrolle — Sie verlassen T1 oft in 10–15 Minuten.',
        tr: 'İstanbul (IST, SAW) veya Ankara (ESB) iç hat uçuşlarında pasaport kontrolü olmadan 10–15 dakika içinde T1 dışına çıkabilirsiniz.',
      },
      badge: {
        ru: '10–15 мин',
        en: '10–15 min',
        de: '10–15 Min.',
        tr: '10–15 dk',
      },
    },
    {
      id: 't1-2',
      stepNo: '02',
      title: {
        ru: 'Автобусы Muttaş и Havaş подаются прямо к дверям T1',
        en: 'Muttaş & Havaş Coaches Wait Directly Outside T1 Doors',
        de: 'Muttaş- & Havaş-Busse warten direkt vor dem Ausgang von T1',
        tr: 'Muttaş ve Havaş Otobüsleri Doğrudan T1 Kapısının Önünde',
      },
      detail: {
        ru: 'Именно под расписание внутренних рейсов синхронизированы большие автобусы Muttaş и Havaş в Фетхие (360 ₺) и Мармарис (500 ₺). Они ждут пассажиров с багажом и отправляются через 20–25 минут после посадки самолёта.',
        en: 'Full-size Muttaş and Havaş coaches to Fethiye (360 ₺) and Marmaris (500 ₺) are specifically timed to domestic arrivals — they wait for baggage claim and depart ~20–25 min after touchdown.',
        de: 'Die Linienbusse von Muttaş & Havaş nach Fethiye (360 ₺) und Marmaris (500 ₺) sind exakt auf Inlandslandungen abgestimmt und warten auf das Gepäck (~20–25 Min. nach Landung).',
        tr: 'Fethiye (360 ₺) ve Marmaris (500 ₺) servisleri doğrudan iç hat uçaklarının iniş saatine göre bekler ve inişten 20–25 dakika sonra hareket eder.',
      },
      highlight: 'tip',
    },
    {
      id: 't1-3',
      stepNo: '03',
      title: {
        ru: 'Стыковка с международного рейса на внутренний (и обратно)',
        en: 'Self-Connecting Between International T2 and Domestic T1',
        de: 'Umstieg zwischen International T2 und Inland T1',
        tr: 'Dış Hatlar T2 – İç Hatlar T1 Aktarması',
      },
      detail: {
        ru: 'Здания стоят рядом (3–5 мин пешком по улице), но если билеты куплены раздельно, закладывайте минимум 2 часа между рейсами на получение и повторную сдачу багажа.',
        en: 'The buildings sit side by side (3–5 min walk outdoors), yet on separate tickets always leave at least 2 hours to collect bags, walk across, and clear check-in cutoff.',
        de: 'Die Gebäude liegen nebeneinander (3–5 Min. zu Fuß), bei getrennten Tickets aber mindestens 2 Stunden Puffer für Gepäck und Check-in einplanen.',
        tr: 'İki terminal yan yana (yürüyerek 3–5 dk), ancak ayrı biletlerde bagaj alımı ve yeni check-in için mutlaka en az 2 saat pay bırakın.',
      },
      highlight: 'warning',
    },
  ],
  departure: [
    {
      id: 'dep-1',
      stepNo: '01',
      title: {
        ru: 'Во сколько приезжать и двойной досмотр в терминалах Турции',
        en: 'Arrival Buffer & Turkey’s Two-Stage Security Screening',
        de: 'Ankunftszeit & doppelte Sicherheitskontrolle in der Türkei',
        tr: 'Ne Zaman Gelmeli ve Çift Güvenlik Kontrolü',
      },
      detail: {
        ru: 'Как и во всех аэропортах Турции, первый досмотр багажа и рамок стоит сразу на входе с улицы в терминал, а второй — после паспортного контроля/перед выходом к гейтам. Приезжайте за 2,5–3 часа до международного вылета и за 1,5 часа до внутреннего.',
        en: 'As across Turkey, first X-ray screening happens right at the terminal entrance door, followed by passport control and main security before gates. Arrive 2.5–3 hours before international flights and 1.5 hours before domestic flights.',
        de: 'Wie überall in der Türkei gibt es die erste Gepäckkontrolle direkt am Gebäudeeingang und eine zweite nach dem Check-in. Kommen Sie 2,5–3 Std. vor internationalen bzw. 1,5 Std. vor Inlandsflügen.',
        tr: 'Türkiye genelinde olduğu gibi ilk X-Ray kontrolü terminal giriş kapısında, ikinci kontrol ise pasaport sonrasında yapılır. Dış hatlarda 2,5–3 saat, iç hatlarda 1,5 saat önce gelin.',
      },
      highlight: 'warning',
    },
    {
      id: 'dep-2',
      stepNo: '02',
      title: {
        ru: 'Оформление Tax Free (штамп таможни — ДО сдачи чемодана!)',
        en: 'Tax Free Refund Stamp (Before Checking Your Suitcase!)',
        de: 'Tax-Free-Stempel beim Zoll (VOR der Gepäckaufgabe!)',
        tr: 'Tax Free Gümrük Onayı (Valizi Vermeden ÖNCE!)',
      },
      detail: {
        ru: 'Если везёте покупки по чекам Tax Free в багаже, сначала подойдите к стойке таможни (Gümrük / Tax Free) в общем зале вылета до регистрации, чтобы предъявить вещи и получить штамп, и только потом сдавайте чемодан.',
        en: 'Carrying Tax Free purchases inside checked luggage? Visit the Customs / Tax Free validation desk in the public departures hall before bag drop so officers can inspect items and stamp forms.',
        de: 'Bei Tax-Free-Einkäufen im Aufgabegepäck zuerst vor dem Check-in zum Zollschlalter (Gümrük/Tax Free) gehen, Ware vorzeigen und Stempel holen — erst danach Koffer abgeben.',
        tr: 'Valizinizde Tax Free alışverişi varsa, check-in yapıp bagajı teslim etmeden önce giden yolcu salonundaki Gümrük/Tax Free ofisinden onay damgası alın.',
      },
      highlight: 'action',
    },
    {
      id: 'dep-3',
      stepNo: '03',
      title: {
        ru: 'Еда в чистой зоне (цены в €) vs перекус в городе Даламан',
        en: 'Airside Euro Cafe Prices vs Dining in Dalaman Town Beforehand',
        de: 'Euro-Preise im Sicherheitsbereich vs. Essen vorab in Dalaman',
        tr: 'Terminal İçi Euro Fiyatları ve Dalaman Merkezde Yemek',
      },
      detail: {
        ru: 'В чистой зоне T2 после контроля цены в кофейнях и ресторанах номинированы в евро (кофе/сэндвич легко выходят в €12–20). Если вы на арендном авто без спешки — заправиться и пообедать в центре Даламана (в 6 км) выйдет в 3–4 раза дешевле.',
        en: 'Airside cafes past T2 passport control price menus in Euros at steep airport rates (expect €12–20 for coffee and a sandwich). Driving a rental car? Refuel and grab lunch in Dalaman town 6 km away for a third of the price.',
        de: 'Cafés hinter der Passkontrolle rechnen in Euro ab (Kaffee + Sandwich oft 12–20 €). Mit dem Mietwagen lohnt sich zuvor ein kurzer Stopp zum Essen und Tanken in Dalaman-Stadt (6 km).',
        tr: 'Pasaport sonrası kafe ve restoranlarda fiyatlar Euro üzerinden oldukça yüksektir. Kiralık aracınız varsa 6 km mesafedeki Dalaman merkezde yakıt alıp yemek yemek 3–4 kat daha ekonomiktir.',
      },
      highlight: 'tip',
    },
  ],
};

// SOURCE [28.11.2026]: Инфраструктура терминалов, Wi-Fi 240 мин, CIP Lounge, камера хранения 24/7 и парковка — YDA Dalaman Airport (URL: https://www.dalamanhavalimani.com и https://www.dalamanairport.aero/en/)
export const TERMINAL_SERVICES: TerminalServiceCard[] = [
  {
    id: 'wifi',
    iconKey: 'wifi',
    title: {
      ru: 'DLM free Wi-Fi — 240 минут',
      en: 'DLM Free Wi-Fi — 240 Minutes',
      de: 'DLM Free Wi-Fi — 240 Minuten',
      tr: 'DLM Free Wi-Fi — 240 Dakika',
    },
    summary: {
      ru: 'Работает в обоих терминалах T1 и T2. Регистрация по SMS или по паспорту через белый киоск в зале прилёта/вылета.',
      en: 'Available across T1 and T2. Sign in via SMS or scan your passport at the white Wi-Fi kiosks in arrivals/departures.',
      de: 'In T1 & T2 verfügbar. Anmeldung per SMS oder Pass-Scan am weißen WLAN-Kiosk.',
      tr: 'T1 ve T2 genelinde geçerlidir. SMS ile veya kioskta pasaport okutarak bağlanılır.',
    },
    priceOrStatus: {
      ru: 'Бесплатно (4 часа)',
      en: 'Free (4 hours)',
      de: 'Kostenlos (4 Std.)',
      tr: 'Ücretsiz (4 saat)',
    },
  },
  {
    id: 'lounge',
    iconKey: 'lounge',
    title: {
      ru: 'CIP Lounge и Fast Track в T2',
      en: 'CIP Lounge & Fast Track (T2)',
      de: 'CIP Lounge & Fast Track (T2)',
      tr: 'CIP Lounge & Fast Track (T2)',
    },
    summary: {
      ru: 'Шведский стол, напитки, тихие кресла, душевые и детская зона после паспортного контроля. Fast Track реально экономит время в уикенд-волны чартеров.',
      en: 'Open buffet, drinks, quiet seating, showers, and kids corner past passport control. Fast Track pays off during peak weekend charter waves.',
      de: 'Buffet, Getränke, Ruhezonen, Duschen und Spielecke hinter der Passkontrolle. Fast Track lohnt sich an starken Charter-Wochenenden.',
      tr: 'Pasaport sonrası açık büfe, içecekler, duş ve çocuk oyun alanı. Yaz hafta sonlarında Fast Track ciddi zaman kazandırır.',
    },
    priceOrStatus: {
      ru: 'Оплата на входе / Priority Pass',
      en: 'Pay at desk / Lounge Pass',
      de: 'Vor Ort / Lounge-Pass',
      tr: 'Girişte ödeme / Kart programları',
    },
  },
  {
    id: 'luggage',
    iconKey: 'luggage',
    title: {
      ru: 'Багаж, упаковка и Lost & Found',
      en: 'Left Luggage, Wrapping & Lost & Found',
      de: 'Gepäckaufbewahrung, Folie & Fundbüro',
      tr: 'Emanet Bagaj, Sarma ve Kayıp Eşya',
    },
    summary: {
      ru: 'Круглосуточная камера хранения и стойки плёнки-упаковки находятся в залах вылета; офис розыска багажа (Lost & Found) — в зоне прилёта.',
      en: '24/7 left-luggage storage and wrapping machines sit in the departures halls; Lost & Found baggage tracing desks are inside arrivals.',
      de: '24/7 Gepäckaufbewahrung und Wickelstationen in der Abflughalle; Lost & Found in der Ankunft.',
      tr: '7/24 emanet bagaj ofisi ve sarma üniteleri giden yolcu salonunda; kayıp eşya birimi gelen yolcu katındadır.',
    },
    priceOrStatus: {
      ru: 'Работает 24/7',
      en: 'Open 24/7',
      de: '24/7 geöffnet',
      tr: '7/24 açık',
    },
  },
  {
    id: 'parking',
    iconKey: 'parking',
    title: {
      ru: 'Парковка и короткая высадка',
      en: 'Airport Parking & Drop-off Lanes',
      de: 'Flughafenparkplatz & Kurzhaltezone',
      tr: 'Otopark ve Hızlı Yolcu Bırakma',
    },
    summary: {
      ru: 'Первые минуты перед эстакадой предназначены для быстрой высадки без ожидания. Открытая парковка YDA прямо напротив T1 и T2 работает 24/7.',
      en: 'Curbside lanes outside departures allow brief drop-offs only; no unattended waiting. Open-air YDA parking directly opposite T1 & T2 runs 24/7.',
      de: 'Vor den Eingängen nur kurzes Aussteigen gestattet. Der Hauptparkplatz direkt gegenüber T1 & T2 ist rund um die Uhr offen.',
      tr: 'Terminal önü sadece hızlı indirme-bindirme içindir. T1 ve T2 karşısındaki ana otopark 7/24 hizmet verir.',
    },
    priceOrStatus: {
      ru: 'Круглосуточно',
      en: '24/7 access',
      de: '24/7 zugänglich',
      tr: '7/24 erişim',
    },
  },
  {
    id: 'family',
    iconKey: 'family',
    title: {
      ru: 'С детьми и пассажиры PRM',
      en: 'Traveling With Kids & PRM Assistance',
      de: 'Familien & Barrierefreiheit (PRM)',
      tr: 'Çocuklu Aileler ve PRM Desteği',
    },
    summary: {
      ru: 'Во всех 4 уровнях T2 есть лифты, пеленальные комнаты и бесплатный приоритетный коридор; коляску-трость обычно можно сдать прямо у трапа.',
      en: 'T2’s four levels include elevators, baby-care rooms, and priority lanes; lightweight strollers are usually gate-checked at aircraft doors.',
      de: 'Alle 4 Ebenen von T2 bieten Aufzüge, Wickelräume und Prioritäts-Spuren; Buggys gehen meist bis ans Gate.',
      tr: 'T2’nin tüm katlarında asansör, bebek bakım odası ve öncelikli geçiş bulunur; pusetler genelde uçak kapısına kadar alınır.',
    },
    priceOrStatus: {
      ru: 'Лифты и комнаты матери',
      en: 'Elevators & baby rooms',
      de: 'Aufzüge & Wickelräume',
      tr: 'Asansör & bebek odası',
    },
  },
  {
    id: 'sleep',
    iconKey: 'sleep',
    title: {
      ru: 'Ночной прилёт: ночёвка рядом с DLM',
      en: 'Late-Night Arrivals: Sleeping Near DLM',
      de: 'Spätankunft: Übernachtung nahe DLM',
      tr: 'Gece İnişleri: DLM Yakınında Konaklama',
    },
    summary: {
      ru: 'Если самолёт садится после полуночи, а ехать предстоит в Каш или Датчу по горному серпантину (2–2,5 ч), безопаснее переночевать 1 ночь в Даламане (6 км) или Сарыгерме (20 мин) и выехать утром.',
      en: 'Landing past midnight with a 2–2.5h mountain drive to Kaş or Datça ahead? Consider sleeping the first night in Dalaman town (6 km) or Sarıgerme (20 min) and driving fresh at sunrise.',
      de: 'Bei Landung nach Mitternacht vor der 2–2,5-stündigen Serpentinenfahrt nach Kaş oder Datça empfiehlt sich eine erste Nacht in Dalaman (6 km) oder Sarıgerme (20 Min.).',
      tr: 'Gece yarısı inişlerinde Kaş veya Datça gibi virajlı 2–2,5 saatlik yollar yerine ilk gece Dalaman (6 km) veya Sarıgerme’de (20 dk) konaklamak daha rahattır.',
    },
    priceOrStatus: {
      ru: '10–20 мин до отеля',
      en: '10–20 min to bed',
      de: '10–20 Min. zum Bett',
      tr: '10–20 dk mesafe',
    },
  },
];

// SOURCE [28.11.2026]: Сезонный профиль и география маршрутной сети DLM (120+ направлений в пик сезона) — YDA Dalaman Airport (URL: https://www.dalamanairport.aero/en/) и Wikipedia Dalaman Airport (URL: https://en.wikipedia.org/wiki/Dalaman_Airport)
export const MONTHLY_TRAFFIC_LOAD: Array<{
  month: Record<LocaleCode, string>;
  level: 1 | 2 | 3 | 4 | 5;
  label: Record<LocaleCode, string>;
}> = [
  { month: { ru: 'Янв', en: 'Jan', de: 'Jan', tr: 'Oca' }, level: 1, label: { ru: 'Внутренние (IST/SAW/ESB)', en: 'Domestic links', de: 'Inlandsflüge', tr: 'İç hatlar' } },
  { month: { ru: 'Фев', en: 'Feb', de: 'Feb', tr: 'Şub' }, level: 1, label: { ru: 'Внутренние (IST/SAW/ESB)', en: 'Domestic links', de: 'Inlandsflüge', tr: 'İç hatlar' } },
  { month: { ru: 'Мар', en: 'Mar', de: 'Mär', tr: 'Mar' }, level: 2, label: { ru: 'Старт первых чартеров', en: 'Early UK/EU start', de: 'Frühstart UK/EU', tr: 'İlk dış hatlar' } },
  { month: { ru: 'Апр', en: 'Apr', de: 'Apr', tr: 'Nis' }, level: 3, label: { ru: 'Открытие T2 в полном объёме', en: 'Full T2 season opens', de: 'T2-Saisonstart', tr: 'T2 tam açılış' } },
  { month: { ru: 'Май', en: 'May', de: 'Mai', tr: 'May' }, level: 4, label: { ru: 'Высокий сезон стартовал', en: 'Busy spring waves', de: 'Starke Welle', tr: 'Yoğun başlangıç' } },
  { month: { ru: 'Июн', en: 'Jun', de: 'Jun', tr: 'Haz' }, level: 5, label: { ru: 'Плотный трафик чартеров', en: 'Peak summer waves', de: 'Hochsaison', tr: 'Yüksek sezon' } },
  { month: { ru: 'Июл', en: 'Jul', de: 'Jul', tr: 'Tem' }, level: 5, label: { ru: 'Максимум + заторы у D400', en: 'Peak + D400 traffic', de: 'Maximum + Stau', tr: 'Zirve yoğunluk' } },
  { month: { ru: 'Авг', en: 'Aug', de: 'Aug', tr: 'Ağu' }, level: 5, label: { ru: 'Пик (жара и очереди)', en: 'Absolute peak', de: 'Spitzensaison', tr: 'En yoğun ay' } },
  { month: { ru: 'Сен', en: 'Sep', de: 'Sep', tr: 'Eyl' }, level: 4, label: { ru: 'Бархатный сезон (много рейсов)', en: 'Velvet peak season', de: 'Hochsaison-Herbst', tr: 'Sarıyaz yoğunluğu' } },
  { month: { ru: 'Окт', en: 'Oct', de: 'Okt', tr: 'Eki' }, level: 3, label: { ru: 'Финал чартеров в конце месяца', en: 'Charters wind down late Oct', de: 'Saisonende Ende Okt.', tr: 'Ekim sonu kapanış' } },
  { month: { ru: 'Ноя', en: 'Nov', de: 'Nov', tr: 'Kas' }, level: 1, label: { ru: 'Внутренние + редкие UK', en: 'Domestic + select UK', de: 'Inland + wenig UK', tr: 'İç hat + sınırlı UK' } },
  { month: { ru: 'Дек', en: 'Dec', de: 'Dez', tr: 'Ara' }, level: 1, label: { ru: 'Круглогодичный T1', en: 'Year-round T1', de: 'Ganzjährig T1', tr: 'Yıl boyu T1' } },
];

export const AIRLINE_WAVES: AirlineWave[] = [
  {
    id: 'domestic',
    badge: {
      ru: 'Круглый год · T1',
      en: 'Year-Round · T1',
      de: 'Ganzjährig · T1',
      tr: 'Tüm Yıl · T1',
    },
    title: {
      ru: 'Стамбул (IST / SAW) и Анкара (ESB) — главные хабы',
      en: 'Istanbul (IST / SAW) & Ankara (ESB) Year-Round Hubs',
      de: 'Istanbul (IST / SAW) & Ankara (ESB) Ganzjahreshubs',
      tr: 'İstanbul (IST / SAW) ve Ankara (ESB) Bağlantıları',
    },
    seasonWindow: {
      ru: 'Ежедневно 12 месяцев в году (перелёт ~1 ч 15 мин)',
      en: 'Daily 12 months a year (~1h 15m flight)',
      de: 'Täglich ganzjährig (ca. 1 Std. 15 Min. Flug)',
      tr: '12 ay her gün (~1 saat 15 dk uçuş)',
    },
    airlines: 'Turkish Airlines (TK), Pegasus Airlines (PC), AJet (VF)',
    notes: {
      ru: 'Зимой и в межсезонье 90% прилётов идут именно через Стамбул; автобусы Muttaş и Havaş подстроены под эти рейсы.',
      en: 'From November to March, Istanbul connections account for the vast majority of arrivals; Muttaş & Havaş shuttles sync directly with these flights.',
      de: 'Von November bis März laufen fast alle Ankünfte über Istanbul; Muttaş & Havaş richten sich nach diesen Flügen.',
      tr: 'Kasım–Mart döneminde uçuşların büyük bölümü İstanbul üzerinden yapılır; Muttaş ve Havaş saatleri bu seferlere bağlıdır.',
    },
  },
  {
    id: 'europe-uk',
    badge: {
      ru: 'Апрель — Октябрь · T2',
      en: 'April – October · T2',
      de: 'April – Oktober · T2',
      tr: 'Nisan – Ekim · T2',
    },
    title: {
      ru: 'Европа и Великобритания: лоукостеры и чартеры',
      en: 'UK & Mainland Europe Low-Cost & Charter Network',
      de: 'Europa & Großbritannien: Low-Cost & Charter',
      tr: 'Avrupa ve İngiltere Direkt & Charter Hatları',
    },
    seasonWindow: {
      ru: 'Апрель — октябрь (более 120 направлений на пике)',
      en: 'April – October (120+ peak seasonal destinations)',
      de: 'April – Oktober (über 120 Saisonziele)',
      tr: 'Nisan – Ekim (zirvede 120+ dış hat noktası)',
    },
    airlines: 'easyJet (U2), Jet2 (LS), TUI Airways (BY), SunExpress (XQ), Ryanair (FR), Wizz Air (W6/W9), Condor (DE), Corendon (XC), Eurowings (EW)',
    notes: {
      ru: 'Крупнейший зарубежный поток в DLM — из Великобритании и Германии (Лондон, Манчестер, Мюнхен, Франкфурт, Дюссельдорф). По пятницам и выходным очереди на паспортном контроле максимальны.',
      en: 'UK and German routes drive the highest summer volume into T2 (London, Manchester, Munich, Frankfurt, Düsseldorf). Expect peak terminal crowds on Fridays and weekends.',
      de: 'Großbritannien und Deutschland stellen das größte Sommervolumen in T2 (London, Manchester, München, Frankfurt, Düsseldorf). Am Wochenende längere Kontrollen einplanen.',
      tr: 'Dış hatlarda en yoğun trafik İngiltere ve Almanya hatlarından gelir; cuma ve hafta sonları T2 pasaport sıraları uzayabilir.',
    },
  },
  {
    id: 'cis-east',
    badge: {
      ru: 'Май — Октябрь · T2',
      en: 'May – October · T2',
      de: 'Mai – Oktober · T2',
      tr: 'Mayıs – Ekim · T2',
    },
    title: {
      ru: 'Прямые рейсы и стыковки из России, СНГ и Восточной Европы',
      en: 'Direct & Connecting Flights From CIS & Eastern Europe',
      de: 'Direkt- & Anschlussflüge aus GUS & Osteuropa',
      tr: 'BDT ve Doğu Avrupa Direkt & Aktarmalı Seferleri',
    },
    seasonWindow: {
      ru: 'Май — октябрь прямые; круглый год через IST/SAW',
      en: 'May – October direct; year-round via IST/SAW',
      de: 'Mai – Oktober direkt; ganzjährig via IST/SAW',
      tr: 'Mayıs – Ekim direkt; yıl boyu IST/SAW aktarmalı',
    },
    airlines: 'Aeroflot (SU), S7 Airlines, Southwind (2S), Pegasus (PC), Turkish Airlines (TK), AZAL (J2), Air Astana (KC)',
    notes: {
      ru: 'Летом прямые рейсы из Москвы, Санкт-Петербурга, Казани и Екатеринбурга приводят самолёт в DLM за ~5 часов, без полуторачасового прохода как в Анталье.',
      en: 'Summer non-stop services cut total travel time sharply compared to Antalya, getting resort guests onto Sarıgerme, Göcek, or Fethiye roads within an hour of landing.',
      de: 'Sommerliche Direktflüge verkürzen die Gesamtanreise deutlich — schneller als über Antalya.',
      tr: 'Yaz sezonundaki direkt seferler Antalya’ya kıyasla sahil beldelerine çok daha hızlı erişim sağlar.',
    },
  },
];

// SOURCE [28.11.2026]: Часто задаваемые вопросы по DLM, расписанию шаттлов Muttaş/Havaş, тоннелю Гёджек и Tax Free — YDA Dalaman Airport (URL: https://www.dalamanhavalimani.com) и MUTTAŞ (URL: https://www.muttas.com.tr)
export const AIRPORT_FAQS: AirportFaq[] = [
  {
    id: 'faq-night-bus',
    question: {
      ru: 'Ходят ли автобусы Muttaş и Havaş ночью, если международный рейс прилетает в 02:00?',
      en: 'Do Muttaş and Havaş buses run at 02:00 AM for late international arrivals?',
      de: 'Fahren Muttaş- und Havaş-Busse nachts um 02:00 Uhr bei späten Auslandsflügen?',
      tr: 'Gece 02:00’de inen dış hat uçakları için Muttaş ve Havaş servisi var mı?',
    },
    answer: {
      ru: 'График автобусов Muttaş и Havaş жёстко привязан именно к прилётам ВНУТРЕННИХ рейсов (из Стамбула и Анкары), а не к ночным чартерам. Если рядом с вашим прилётом нет внутреннего самолёта, ближайший шаттл может быть только под утренний борт. Ночью надёжнее заранее заказать трансфер или взять официальное такси у выхода.',
      en: 'Muttaş and Havaş schedules are synchronized primarily to incoming DOMESTIC flights (Istanbul/Ankara), not late-night international charters. If no domestic flight lands nearby, you may wait until morning — pre-booking a private transfer or taking a curb taxi is much safer at night.',
      de: 'Muttaş und Havaş richten sich nach INLANDSFLÜGEN (Istanbul/Ankara), nicht nach späten Charterflügen. Nachts ist ein vorgebuchter Transfer oder ein Taxi deutlich zuverlässiger.',
      tr: 'Muttaş ve Havaş seferleri temel olarak İÇ HAT iniş saatlerine göre planlanır. Gece saatlerinde yakın bir iç hat inişi yoksa sabahı beklememek için taksi veya ön rezervasyonlu transfer tercih edilmelidir.',
    },
  },
  {
    id: 'faq-dolmus-airport',
    question: {
      ru: 'Как добраться в аэропорт Даламан и из него на обычном общественном транспорте (долмуше)?',
      en: 'Can I reach or leave Dalaman Airport by regular local dolmuş minibus?',
      de: 'Kommt man mit dem normalen Dolmuş zum Flughafen Dalaman oder von dort weg?',
      tr: 'Dalaman Havalimanı’na veya havalimanından normal dolmuşla ulaşım mümkün mü?',
    },
    answer: {
      ru: 'Городские маршрутки-долмуши прямо на перрон к терминалам T1/T2 не заезжают. Из аэропорта и в аэропорт напрямую ходят только большие автобусы Muttaş и Havaş (до Фетхие — 360 ₺, Мармариса — 500 ₺, Гёджека/Ортаджи на трассе D400 — 260 ₺). Чтобы добраться в Олюдениз, Дальян, Каш или Датчу общественным транспортом, вы доезжаете на Muttaş до ближайшего автовокзала (Фетхие, Мармарис или Ортаджа) и там пересаживаетесь на местный долмуш.',
      en: 'Local dolmuş minibuses do not enter the T1/T2 terminal forecourt. Direct public transit consists of Muttaş and Havaş coaches (360 ₺ to Fethiye, 500 ₺ to Marmaris, 260 ₺ to Göcek/Ortaca on D400). To reach Ölüdeniz, Dalyan, Kaş, or Datça by bus, ride Muttaş to the nearest Otogar (Fethiye, Marmaris, or Ortaca) and switch to a local dolmuş.',
      de: 'Normale Stadt-Dolmuşse fahren nicht direkt bis vor T1/T2. Direkter ÖPNV erfolgt mit Muttaş/Havaş (360 ₺ Fethiye, 500 ₺ Marmaris, 260 ₺ Göcek/Ortaca). Für Ölüdeniz, Dalyan, Kaş oder Datça steigt man am jeweiligen Otogar in den lokalen Dolmuş um.',
      tr: 'Şehir içi dolmuşlar doğrudan T1/T2 terminal önüne girmez. Doğrudan toplu taşıma Muttaş ve Havaş otobüsleriyle yapılır (Fethiye 360 ₺, Marmaris 500 ₺, Göcek/Ortaca D400 üzeri 260 ₺). Ölüdeniz, Dalyan, Kaş veya Datça için ilgili otogarda yerel dolmuşlara aktarma yapılır.',
    },
  },
  {
    id: 'faq-walk-t1-t2',
    question: {
      ru: 'Сколько идти пешком между международным терминалом T2 и внутренним T1?',
      en: 'How long is the walk between International Terminal T2 and Domestic Terminal T1?',
      de: 'Wie weit ist der Fußweg zwischen Terminal 2 (International) und Terminal 1 (Inland)?',
      tr: 'Dış Hatlar (T2) ile İç Hatlar (T1) arası yürüyerek ne kadar sürer?',
    },
    answer: {
      ru: 'Здания стоят рядом на одном уровне — неспешная прогулка по ровному тротуару вдоль фасада с чемоданом занимает 3–5 минут (примерно 300 метров).',
      en: 'The two terminals sit side by side on flat ground — an easy 3–5 minute walk (~300 meters) along the curbside walkway even with rolling luggage.',
      de: 'Beide Gebäude liegen direkt nebeneinander auf einer Ebene — etwa 3–5 Minuten Fußweg (~300 m) entlang des Bürgersteigs.',
      tr: 'İki terminal yan yana ve düz ayak konumdadır; valizle bile yaklaşık 300 metrelik kaldırımdan 3–5 dakikada yürünür.',
    },
  },
  {
    id: 'faq-gocek-tunnel',
    question: {
      ru: 'Как оплатить платный тоннель Гёджек по дороге из аэропорта в Фетхие или Каш?',
      en: 'How do I pay the Göcek Tunnel toll when driving from DLM to Fethiye or Kaş?',
      de: 'Wie bezahlt man den Göcek-Tunnel auf der Fahrt vom DLM nach Fethiye oder Kaş?',
      tr: 'Havalimanından Fethiye veya Kaş’a giderken Göcek Tüneli ücreti nasıl ödenir?',
    },
    answer: {
      ru: 'В 2026 году проезд легковушки стоит 75 ₺ (~1,4 €), и НАЛИЧНЫЕ НА ШЛАГБАУМЕ НЕ ПРИНИМАЮТ. Если на лобовом стекле прокатного авто есть стикер HGS — проезжаете через полосу HGS (прокатчик выставит счёт при сдаче), либо оплачиваете бесконтактной банковской картой через переносной терминал контролёра у шлагбаума.',
      en: 'In 2026 the car toll is 75 ₺ (~€1.40) and CASH IS NOT ACCEPTED at the booths. Drive through using your rental car’s HGS windshield tag (billed at return) or tap a contactless bank card on the attendant’s handheld terminal.',
      de: '2026 kostet die Pkw-Durchfahrt 75 ₺ (~1,40 €), BARGELD WIRD NICHT AKZEPTIERT. Nutzen Sie das HGS-Etikett des Mietwagens oder zahlen Sie per Kontaktlos-Karte beim Personal an der Schranke.',
      tr: '2026 yılında otomobil geçiş ücreti 75 ₺’dir ve GİŞELERDE NAKİT GEÇMEZ. Kiralık aracın HGS etiketiyle geçebilir veya görevlinin el POS cihazından temassız kartla ödeyebilirsiniz.',
    },
  },
  {
    id: 'faq-wifi-no-sms',
    question: {
      ru: 'Как подключиться к бесплатному Wi-Fi в аэропорту Даламан, если не приходят SMS?',
      en: 'How can I connect to DLM free Wi-Fi if I cannot receive SMS in roaming?',
      de: 'Wie nutze ich das kostenlose DLM-WLAN ohne Roaming-SMS?',
      tr: 'SMS gelmiyorsa Dalaman Havalimanı ücretsiz Wi-Fi’sine nasıl bağlanırım?',
    },
    answer: {
      ru: 'В залах прилёта и вылета стоят белые сенсорные киоски Wi-Fi. Приложите страницу с фото вашего загранпаспорта к сканеру — автомат распечатает чек с одноразовым паролем для сети «DLM free Wi-Fi» (работает бесплатно 240 минут).',
      en: 'Use the white self-service Wi-Fi kiosks in arrivals or departures: scan your passport photo page and the machine prints a slip with a one-time access code for "DLM free Wi-Fi" (240 minutes free).',
      de: 'Nutzen Sie die weißen Selbstbedienungs-Kioske in der Ankunfts- oder Abflughalle: Reisepass scannen und den gedruckten Code für „DLM free Wi-Fi“ (240 Min.) eingeben.',
      tr: 'Gelen veya giden yolcu salonundaki beyaz Wi-Fi kiosklarında pasaportunuzu okutarak 240 dakikalık ücretsiz giriş şifrenizi fiş olarak alabilirsiniz.',
    },
  },
  {
    id: 'faq-boarding-pass',
    question: {
      ru: 'Нужно ли распечатывать посадочный талон заранее при вылете из Даламана?',
      en: 'Do I need a printed boarding pass when departing from Dalaman (DLM)?',
      de: 'Braucht man beim Abflug ab Dalaman eine gedruckte Bordkarte?',
      tr: 'Dalaman’dan uçarken basılı biniş kartı şart mı?',
    },
    answer: {
      ru: 'На внутренних рейсах и большинстве регулярных международных достаточно мобильного QR-кода. Однако если вы летите чартером или лоукостером без сдачи багажа (особенно Ryanair / Wizz Air / некоторые туроператоры), стойка регистрации может требовать бумажный талон или визовую проверку — при сомнениях лучше зайти на стойку с паспортом за 2,5 часа.',
      en: 'Mobile QR passes work for domestic flights and most major airlines. However, on some budget/charter carriers (such as Ryanair or tour charters), document check or paper boarding pass rules apply — check your airline rules and arrive 2.5 hours ahead.',
      de: 'Für Inlandsflüge und die meisten Linienflüge genügt der mobile QR-Code. Manche Charter- oder Billigairlines (z. B. Ryanair) verlangen einen Dokumenten-Check am Schalter.',
      tr: 'İç hatlarda ve çoğu tarifeli uçuşta mobil QR kod yeterlidir; ancak bazı charter ve düşük maliyetli havayollarında kontuardan belge kontrolü veya basılı biniş kartı gerekebilir.',
    },
  },
  {
    id: 'faq-tax-free',
    question: {
      ru: 'Где оформлять возврат Tax Free в аэропорту Даламан?',
      en: 'Where do I claim Tax Free customs stamps at Dalaman Airport?',
      de: 'Wo bekommt man den Tax-Free-Zollstempel am Flughafen Dalaman?',
      tr: 'Dalaman Havalimanı’nda Tax Free iade işlemleri nerede yapılır?',
    },
    answer: {
      ru: 'Штамп турецкой таможни ставится ДО прохождения паспортного контроля: если товары лежат в сдаваемом чемодане — покажите их на таможенной стойке в общем зале вылета перед сдачей багажа. После паспортного контроля в T2 работают пункты выдачи/возврата (Global Blue и др.).',
      en: 'Customs validation happens BEFORE security/passport control if items are in checked bags — visit the Customs desk in the public T2 departures hall before bag drop. Refund payout counters sit airside past passport control.',
      de: 'Der Zollstempel erfolgt VOR der Gepäckaufgabe am Zollschlalter in der öffentlichen Abflughalle T2. Die Auszahlungsstellen befinden sich hinter der Passkontrolle.',
      tr: 'Vergi iadesi için gümrük onayı, valiz tesliminden ÖNCE T2 giden yolcu genel alanındaki gümrük ofisinde yapılır; ödeme noktaları pasaport kontrolü sonrasındadır.',
    },
  },
  {
    id: 'faq-shuttle-payment',
    question: {
      ru: 'Как оплатить шаттлы Muttaş и Havaş — нужна ли транспортная карта или бронь?',
      en: 'How do I pay for Muttaş & Havaş shuttles — do I need a transit card or pre-booking?',
      de: 'Wie bezahlt man Muttaş- & Havaş-Shuttles — braucht man eine Vorbuchung?',
      tr: 'Muttaş ve Havaş otobüslerinde ödeme nasıl yapılır, önceden bilet gerekir mi?',
    },
    answer: {
      ru: 'Онлайн-бронь и локальная транспортная карта MuğlaKart для аэропортового шаттла НЕ нужны. Билет оплачивается прямо при посадке наличными лирами или обычной бесконтактной банковской картой (кроме российских карт МИР).',
      en: 'No advance booking or MuğlaKart transit card is required for airport coaches. Simply pay onboard with Turkish Lira cash or a contactless Visa/Mastercard.',
      de: 'Keine Vorbuchung und keine MuğlaKart nötig. Sie zahlen einfach beim Einstieg bar in TL oder mit gängiger Kontaktlos-Karte (Visa/Mastercard).',
      tr: 'Havalimanı servisleri için ön rezervasyon veya MuğlaKart gerekmez; otobüse binerken nakit TL veya temassız banka/kredi kartıyla ödeme yapılır.',
    },
  },
];

export const AIRPORT_PHRASES: AirportPhrase[] = [
  {
    id: 'ph-bus',
    turkish: 'Fethiye / Marmaris otobüsü nereden kalkıyor?',
    pronunciation: 'Фе́тхие / Ма́рмарис отобюсю́ нереде́н калкыё́р?',
    meaning: {
      ru: 'Откуда отправляется автобус в Фетхие / Мармарис?',
      en: 'Where does the Fethiye / Marmaris bus depart from?',
      de: 'Wo fährt der Bus nach Fethiye / Marmaris ab?',
      tr: 'Fethiye / Marmaris otobüsünün kalkış yeri',
    },
  },
  {
    id: 'ph-card',
    turkish: 'Kredi kartı geçiyor mu?',
    pronunciation: 'Креди́ карты́ гечиё́р му?',
    meaning: {
      ru: 'Принимаете ли банковскую карту?',
      en: 'Do you accept credit/debit card?',
      de: 'Nehmen Sie Kartenzahlung?',
      tr: 'Kredi kartı geçerliliği sorusu',
    },
  },
  {
    id: 'ph-t1',
    turkish: 'İç hatlar terminali ne tarafta?',
    pronunciation: 'Ич хатла́р терминали́ не тарафта́?',
    meaning: {
      ru: 'В какой стороне внутренний терминал (T1)?',
      en: 'Which way is the Domestic Terminal (T1)?',
      de: 'Wo geht es zum Inlandsterminal (T1)?',
      tr: 'İç hatlar terminali yön tarifi',
    },
  },
  {
    id: 'ph-meter',
    turkish: 'Taksimetre açar mısınız, lütfen?',
    pronunciation: 'Таксиме́тре ача́р мысыны́з, лю́тфен?',
    meaning: {
      ru: 'Включите, пожалуйста, счётчик (для поездок по городу/счётчику)',
      en: 'Could you please turn on the taximeter?',
      de: 'Würden Sie bitte das Taxameter einschalten?',
      tr: 'Taksimetre açtırma ricası',
    },
  },
  {
    id: 'ph-fuel',
    turkish: 'Full yapalım, kredi kartı ile.',
    pronunciation: 'Фуль япалы́м, креди́ карты́ иле́.',
    meaning: {
      ru: 'Полный бак, пожалуйста, оплата картой (на АЗС перед сдачей авто)',
      en: 'Fill it up please, paying by card (at gas stations)',
      de: 'Bitte volltanken, Zahlung mit Karte',
      tr: 'Yakıt istasyonunda depo doldurma',
    },
  },
  {
    id: 'ph-taxfree',
    turkish: 'Tax Free gümrük ofisi nerede?',
    pronunciation: 'Тэкс Фри гюмрю́к офиси́ не́реде?',
    meaning: {
      ru: 'Где находится таможенный пункт Tax Free?',
      en: 'Where is the Tax Free customs office?',
      de: 'Wo ist das Tax-Free-Zollbüro?',
      tr: 'Tax Free gümrük onay noktası',
    },
  },
];

// SOURCE [29.11.2026]: Официальные веб-ресурсы и контактные порталы YDA Dalaman Airport (URL: https://www.dalamanairport.aero/en/), 3D-карта терминалов YDA (URL: https://map.dalamanairport.aero/), прайс-лист такси кооператива (URL: https://www.dalamanairporttaxi.com/tr/fiyat-listesi/), MUTTAŞ (URL: https://www.muttas.com.tr), Havaş (URL: https://www.havas.net) и Flightradar24 (URL: https://www.flightradar24.com/data/airports/dlm)
export const OFFICIAL_AIRPORT_LINKS = {
  ydaHome: 'https://www.dalamanairport.aero/en/',
  ydaFlights: 'https://www.dalamanairport.aero/en/flights',
  ydaTerminalMap: 'https://map.dalamanairport.aero/',
  ydaContact: 'https://www.dalamanairport.aero/en/contact',
  taxiCooperativePrices: 'https://www.dalamanairporttaxi.com/tr/fiyat-listesi/',
  flightradarDlm: 'https://www.flightradar24.com/data/airports/dlm',
  flightradarArrivals: 'https://www.flightradar24.com/data/airports/dlm/arrivals',
  flightradarDepartures: 'https://www.flightradar24.com/data/airports/dlm/departures',
  muttasSite: 'https://www.muttas.com.tr',
  havasDalaman: 'https://www.havas.net/en/bus-services/dalaman',
  wikimediaHeroSource: 'https://commons.wikimedia.org/wiki/File:International_terminal_dalaman_airport_dlm_lbts.jpg',
  wikimediaExteriorSource: 'https://commons.wikimedia.org/wiki/File:Dalaman_Airport_Terminal.JPG',
} as const;

export function resolveAirportLocale(raw?: string): LocaleCode {
  return ['ru', 'en', 'de', 'tr'].includes(raw || '') ? (raw as LocaleCode) : 'en';
}
