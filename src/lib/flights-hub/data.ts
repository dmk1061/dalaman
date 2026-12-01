// SOURCE [01.12.2026]: Направления и расписание аэропорта Даламан DLM: официальный сайт YDA Dalaman Airport (URL: https://www.dalamanairport.aero/en/flights) и агрегатор авиабилетов Aviasales (URL: https://www.aviasales.com/).

import {
  AirportChoiceItem,
  FlightsFaq,
  LocaleCode,
  OriginCityItem,
} from './types';

export function resolveFlightsLocale(raw?: string): LocaleCode {
  if (raw === 'ru' || raw === 'en' || raw === 'de' || raw === 'tr') {
    return raw;
  }
  return 'en';
}

export const ORIGIN_CITIES: OriginCityItem[] = [
  {
    iata: 'MOW',
    name: { ru: 'Москва (MOW)', en: 'Moscow (MOW)', de: 'Moskau (MOW)', tr: 'Moskova (MOW)' },
    hasSeasonalDirect: true,
    directAirlines: 'Turkish Airlines, Azur Air, Southwind, Pegasus',
    baseRoundTripDirectEur: 310,
    baseRoundTripIstEur: 235,
    directTime: { ru: '5 ч 10 мин (прямой)', en: '5h 10m direct', de: '5 Std. 10 Min. direkt', tr: '5 sa 10 dk direkt' },
    istTime: { ru: '7 ч 40 мин через IST/SAW', en: '7h 40m via IST/SAW', de: '7 Std. 40 Min. via IST', tr: 'IST/SAW aktarmalı 7.5 sa' },
  },
  {
    iata: 'LED',
    name: { ru: 'Санкт-Петербург (LED)', en: 'St. Petersburg (LED)', de: 'St. Petersburg (LED)', tr: 'St. Petersburg (LED)' },
    hasSeasonalDirect: true,
    directAirlines: 'Turkish Airlines, Southwind, Pegasus',
    baseRoundTripDirectEur: 340,
    baseRoundTripIstEur: 265,
    directTime: { ru: '5 ч 40 мин (прямой)', en: '5h 40m direct', de: '5 Std. 40 Min. direkt', tr: '5 sa 40 dk direkt' },
    istTime: { ru: '8 ч 15 мин через IST/SAW', en: '8h 15m via IST/SAW', de: '8 Std. 15 Min. via IST', tr: 'IST/SAW aktarmalı 8+ sa' },
  },
  {
    iata: 'KZN',
    name: { ru: 'Казань (KZN)', en: 'Kazan (KZN)', de: 'Kasan (KZN)', tr: 'Kazan (KZN)' },
    hasSeasonalDirect: true,
    directAirlines: 'Southwind, Pegasus (сезонно май–окт)',
    baseRoundTripDirectEur: 325,
    baseRoundTripIstEur: 255,
    directTime: { ru: '4 ч 55 мин (прямой)', en: '4h 55m direct', de: '4 Std. 55 Min. direkt', tr: '4 sa 55 dk direkt' },
    istTime: { ru: '7 ч 30 мин через IST/SAW', en: '7h 30m via IST/SAW', de: '7 Std. 30 Min. via IST', tr: 'IST/SAW aktarmalı 7.5 sa' },
  },
  {
    iata: 'SVX',
    name: { ru: 'Екатеринбург (SVX)', en: 'Yekaterinburg (SVX)', de: 'Jekaterinburg (SVX)', tr: 'Yekaterinburg (SVX)' },
    hasSeasonalDirect: true,
    directAirlines: 'Azur Air / чартеры (май–окт)',
    baseRoundTripDirectEur: 360,
    baseRoundTripIstEur: 285,
    directTime: { ru: '5 ч 25 мин (прямой)', en: '5h 25m direct', de: '5 Std. 25 Min. direkt', tr: '5 sa 25 dk direkt' },
    istTime: { ru: '8 ч 30 мин через IST/SAW', en: '8h 30m via IST/SAW', de: '8 Std. 30 Min. via IST', tr: 'IST/SAW aktarmalı 8.5 sa' },
  },
  {
    iata: 'IST',
    name: { ru: 'Стамбул (IST / SAW)', en: 'Istanbul (IST / SAW)', de: 'Istanbul (IST / SAW)', tr: 'İstanbul (IST / SAW)' },
    hasSeasonalDirect: true,
    directAirlines: 'Turkish Airlines, Pegasus, AJet (15+ рейсов/день)',
    baseRoundTripDirectEur: 85,
    baseRoundTripIstEur: 85,
    directTime: { ru: '1 ч 15 мин (круглый год)', en: '1h 15m (year-round)', de: '1 Std. 15 Min. (ganzjährig)', tr: '1 sa 15 dk (yıl boyu)' },
    istTime: { ru: 'Прямой внутренний перелёт', en: 'Direct domestic leg', de: 'Direkter Inlandsflug', tr: 'Doğrudan iç hat uçuşu' },
  },
  {
    iata: 'LON',
    name: { ru: 'Лондон (LGW / STN / LHR)', en: 'London (LGW / STN / LHR)', de: 'London (LGW / STN / LHR)', tr: 'Londra (LGW / STN / LHR)' },
    hasSeasonalDirect: true,
    directAirlines: 'easyJet, Jet2, TUI, British Airways, SunExpress',
    baseRoundTripDirectEur: 195,
    baseRoundTripIstEur: 175,
    directTime: { ru: '4 ч 05 мин (прямой)', en: '4h 05m direct', de: '4 Std. 05 Min. direkt', tr: '4 sa 05 dk direkt' },
    istTime: { ru: '6 ч 40 мин через SAW/IST', en: '6h 40m via SAW/IST', de: '6 Std. 40 Min. via IST', tr: 'IST/SAW aktarmalı ~7 sa' },
  },
  {
    iata: 'BER',
    name: { ru: 'Берлин (BER)', en: 'Berlin (BER)', de: 'Berlin (BER)', tr: 'Berlin (BER)' },
    hasSeasonalDirect: true,
    directAirlines: 'SunExpress, Corendon, Eurowings (сезонно)',
    baseRoundTripDirectEur: 215,
    baseRoundTripIstEur: 185,
    directTime: { ru: '3 ч 25 мин (прямой)', en: '3h 25m direct', de: '3 Std. 25 Min. direkt', tr: '3 sa 25 dk direkt' },
    istTime: { ru: '6 ч 15 мин через SAW/IST', en: '6h 15m via SAW/IST', de: '6 Std. 15 Min. via IST', tr: 'IST/SAW aktarmalı ~6.5 sa' },
  },
  {
    iata: 'FRA',
    name: { ru: 'Франкфурт (FRA)', en: 'Frankfurt (FRA)', de: 'Frankfurt (FRA)', tr: 'Frankfurt (FRA)' },
    hasSeasonalDirect: true,
    directAirlines: 'SunExpress, Condor, TUI fly, Lufthansa',
    baseRoundTripDirectEur: 225,
    baseRoundTripIstEur: 195,
    directTime: { ru: '3 ч 30 мин (прямой)', en: '3h 30m direct', de: '3 Std. 30 Min. direkt', tr: '3 sa 30 dk direkt' },
    istTime: { ru: '6 ч 20 мин через IST/SAW', en: '6h 20m via IST/SAW', de: '6 Std. 20 Min. via IST', tr: 'IST/SAW aktarmalı ~6.5 sa' },
  },
  {
    iata: 'VIE',
    name: { ru: 'Вена (VIE)', en: 'Vienna (VIE)', de: 'Wien (VIE)', tr: 'Viyana (VIE)' },
    hasSeasonalDirect: true,
    directAirlines: 'SunExpress, Austrian, Corendon (май–окт)',
    baseRoundTripDirectEur: 230,
    baseRoundTripIstEur: 190,
    directTime: { ru: '2 ч 55 мин (прямой)', en: '2h 55m direct', de: '2 Std. 55 Min. direkt', tr: '2 sa 55 dk direkt' },
    istTime: { ru: '5 ч 45 мин через SAW/IST', en: '5h 45m via SAW/IST', de: '5 Std. 45 Min. via IST', tr: 'IST/SAW aktarmalı ~6 sa' },
  },
  {
    iata: 'DXB',
    name: { ru: 'Дубай (DXB)', en: 'Dubai (DXB)', de: 'Dubai (DXB)', tr: 'Dubai (DXB)' },
    hasSeasonalDirect: false,
    directAirlines: 'Turkish Airlines / Pegasus / AJet через Стамбул',
    baseRoundTripDirectEur: 330,
    baseRoundTripIstEur: 270,
    directTime: { ru: 'Обычно со стыковкой в IST/SAW', en: 'Mostly 1-stop via IST/SAW', de: 'Meist 1 Stopp via IST/SAW', tr: 'Çoğunlukla IST/SAW aktarmalı' },
    istTime: { ru: '7 ч 10 мин через Стамбул', en: '7h 10m via Istanbul', de: '7 Std. 10 Min. via Istanbul', tr: 'İstanbul aktarmalı ~7 sa' },
  },
];

export const AIRPORT_COMPARISON: AirportChoiceItem[] = [
  {
    code: 'DLM',
    name: {
      ru: 'Даламан (DLM) — Главный базовый',
      en: 'Dalaman (DLM) — Primary Hub',
      de: 'Dalaman (DLM) — Hauptflughafen',
      tr: 'Dalaman (DLM) — Ana Havalimanı',
    },
    badge: {
      ru: 'ОПТИМАЛЬНО ЛЕТОМ И ОСЕНЬЮ',
      en: 'BEST CHOICE APR–OCT',
      de: 'BESTE WAHL APR–OKT',
      tr: 'EN PRATİK SEÇENEK',
    },
    bestResorts: {
      ru: 'Сарыгерме (15 мин), Гёджек (20 мин), Дальян (30 мин), Фетхие (50 мин), Мармарис (1 ч 20 мин).',
      en: 'Sarıgerme (15m), Göcek (20m), Dalyan (30m), Fethiye (50m), Marmaris (1h 20m).',
      de: 'Sarıgerme (15m), Göcek (20m), Dalyan (30m), Fethiye (50m), Marmaris (1h 20m).',
      tr: 'Sarıgerme (15 dk), Göcek (20 dk), Dalyan (30 dk), Fethiye (50 dk), Marmaris (1.5 sa).',
    },
    whenToPick: {
      ru: 'Всегда с апреля по ноябрь, а зимой — через частую стыковку в Стамбуле (1 ч 15 мин).',
      en: 'Always Apr–Nov via direct flights, or year-round via 1h 15m domestic connection in Istanbul.',
      de: 'Von April bis November direkt oder ganzjährig bequem über Istanbul.',
      tr: 'Nisan–Kasım arası doğrudan; kışın İstanbul üzerinden günde 15+ iç hat seferiyle.',
    },
    transferNote: {
      ru: 'Круглосуточные недорогие шаттлы MUTTAŞ и HAVAŞ прямо от терминала.',
      en: 'Frequent MUTTAŞ & HAVAŞ coaches meet flights right outside arrivals.',
      de: 'Direkte MUTTAŞ- & HAVAŞ-Busse direkt vor dem Terminal.',
      tr: 'Terminal çıkışından MUTTAŞ ve HAVAŞ servisleri doğrudan hareket eder.',
    },
  },
  {
    code: 'AYT',
    name: {
      ru: 'Анталья (AYT) — Альтернатива для Каша / зимы',
      en: 'Antalya (AYT) — Winter & Kaş Alternative',
      de: 'Antalya (AYT) — Winter- & Kaş-Alternative',
      tr: 'Antalya (AYT) — Kış ve Kaş Alternatifi',
    },
    badge: {
      ru: 'ХОРОШО ДЛЯ КАША И ЗИМОВКИ',
      en: 'WINTER & KAŞ BACKUP',
      de: 'WINTER- & KAŞ-ALTERNATIVE',
      tr: 'KIŞIN VE KAŞ İÇİN ALTERNATİF',
    },
    bestResorts: {
      ru: 'Каш и Калкан (~3 ч по красивому прибрежному серпантину D400). До Фетхие — уже ~3 ч 15 мин.',
      en: 'Kaş & Kalkan (~3h along scenic D400 coastal road); Fethiye sits ~3h 15m away.',
      de: 'Kaş & Kalkan (~3 Std. über D400); bis Fethiye ca. 3 Std. 15 Min.',
      tr: 'Kaş ve Kalkan (~3 saat); Fethiye yaklaşık 3 saat 15 dk sürer.',
    },
    whenToPick: {
      ru: 'С ноября по март прямые рейсы из Европы и РФ летают именно в Анталью, когда в DLM прямых почти нет — если вы едете в Каш/Калкан, AYT бывает выгоднее.',
      en: 'Nov–Mar when winter direct flights pause into DLM: if staying in Kaş/Kalkan or catching a sharp charter fare, AYT saves a domestic layover.',
      de: 'Von November bis März fliegen viele Direktflüge nur nach Antalya — ideal, wenn Ihr Ziel Kaş oder Kalkan ist.',
      tr: 'Kış aylarında yurt dışı doğrudan uçuşlar DLM yerine Antalya’da yoğunlaştığında Kaş yolcuları için uygundur.',
    },
    transferNote: {
      ru: 'Автобусы до Каша с автовокзала Антальи (Otogar) ходят каждые 1–2 часа.',
      en: 'Intercity coaches connect Antalya Otogar with Kaş/Fethiye hourly.',
      de: 'Fernbusse ab Antalya Otogar fahren stündlich Richtung Kaş/Fethiye.',
      tr: 'Antalya Otogarı’ndan Kaş ve Fethiye’ye saatlik otobüs seferleri vardır.',
    },
  },
  {
    code: 'BJV',
    name: {
      ru: 'Бодрум–Милас (BJV) — Запас для Датчи / Мармариса',
      en: 'Bodrum (BJV) — Datça & Marmaris Backup',
      de: 'Bodrum (BJV) — Option für Datça/Marmaris',
      tr: 'Bodrum (BJV) — Datça ve Marmaris Seçeneği',
    },
    badge: {
      ru: 'ДЛЯ ДАТЧИ ЧЕРЕЗ ПАРОМ',
      en: 'DATÇA FERRY OPTION',
      de: 'MIT FÄHRE NACH DATÇA',
      tr: 'FERİBOTLA DATÇA',
    },
    bestResorts: {
      ru: 'Датча (~2 ч с учётом автомобильного парома Бодрум–Датча, летом 1 ч 45 мин по воде) и Акьяка (~1 ч 15 мин).',
      en: 'Datça (~2h including seasonal car ferry across Gökova Gulf) & Akyaka (~1h 15m).',
      de: 'Datça (~2 Std. inkl. Autofähre über den Golf von Gökova) & Akyaka (~1 Std. 15 Min.).',
      tr: 'Datça (Bodrum–Datça feribotuyla yazın ~1,5–2 saat) ve Akyaka (~1 sa 15 dk).',
    },
    whenToPick: {
      ru: 'Если билет в BJV на ваши даты сильно дешевле DLM и вы отдыхаете на полуострове Датча или в Акьяке.',
      en: 'Useful when flights into Bodrum price noticeably cheaper and you are heading to Datça or Akyaka.',
      de: 'Sinnvoll bei günstigen BJV-Tarifen mit Reiseziel Datça oder Akyaka.',
      tr: 'Bilet fiyatı daha uygunsa özellikle Datça ve Akyaka tatilleri için değerlendirilebilir.',
    },
    transferNote: {
      ru: 'С мая по октябрь между Бодрумом и Датчей ходит паром Bodrum Ferryboat.',
      en: 'Seasonal car ferries run daily May–October between Bodrum and Datça.',
      de: 'Von Mai bis Oktober verkehren Autofähren zwischen Bodrum und Datça.',
      tr: 'Mayıs–Ekim arası Bodrum–Datça arabalı feribot seferleri aktiftir.',
    },
  },
];

export const FLIGHTS_FAQS: FlightsFaq[] = [
  {
    id: 'faq-charter-vs-regular',
    question: {
      ru: 'Чем эта страница «Авиабилеты и чартеры в Даламан» отличается от обычного поиска билетов?',
      en: 'Why does Dalaman have both "scheduled flights" and "seasonal charters"?',
      de: 'Worin liegt der Unterschied zwischen Linienflügen und Saisonchartern nach Dalaman?',
      tr: 'Dalaman’da tarifeli uçuşlar ile sezonluk çarter seferleri arasındaki fark nedir?',
    },
    answer: {
      ru: 'Даламан (DLM) — курортный аэропорт: прямые рейсы и туристические чартеры (с багажом 20 кг и удобным временем) летают с мая по октябрь. В этот раздел сведена именно специфика DLM: когда открываются прямые чартеры, как зимой лететь через Стамбул, когда выгоднее выбрать Анталью/Бодрум и как сразу пересесть на шаттл MUTTAŞ.',
      en: 'Dalaman (DLM) operates strongly seasonally: direct holiday charters and leisure airlines run packed schedules May–October, while November–April relies heavily on frequent 75-minute domestic hops via Istanbul (IST/SAW).',
      de: 'Dalaman ist stark saisonal geprägt: Von Mai bis Oktober fliegen zahlreiche Direktcharter, im Winter läuft fast alles über schnelle 75-Minuten-Umstiege in Istanbul.',
      tr: 'Dalaman Havalimanı yaz aylarında doğrudan çarter ve dış hat seferleriyle doludur; Kasım–Nisan arasında ise İstanbul (IST/SAW) üzerinden saat başı iç hat bağlantıları ana seçenektir.',
    },
  },
  {
    id: 'faq-charter-separate',
    question: {
      ru: 'Можно ли купить билет на чартер в Даламан отдельно без покупки пакетного тура в отель?',
      en: 'Can I buy a seat-only flight on seasonal Dalaman charters without booking a package tour?',
      de: 'Kann man reine Nur-Flug-Tickets auf Dalaman-Chartern ohne Pauschalreise buchen?',
      tr: 'Dalaman çarter uçuşlarından otel paketi almadan sadece uçak bileti alınabilir mi?',
    },
    answer: {
      ru: 'Да! Почти все оставшиеся блоки мест на чартерах Azur Air, Southwind, SunExpress, Corendon, Jet2 и easyJet свободно продаются как обычные авиабилеты «только перелёт» через Aviasales или напрямую на сайтах авиакомпаний. Внимательно проверяйте норму багажа перед оплатой: многие лоукостеры продают базовый билет без сдаваемого чемодана.',
      en: 'Yes — leisure airlines (easyJet, Jet2, SunExpress, Corendon, Southwind) sell seat-only tickets directly and via Aviasales/Skyscanner. Just double-check whether 20 kg checked luggage is included, as low-cost fares default to small cabin bags only.',
      de: 'Ja — SunExpress, Corendon, Condor & easyJet verkaufen reguläre Nur-Flug-Tickets über Flugsuchmaschinen. Achten Sie im Basistarif auf die oft extra berechneten 20 kg Aufgabegepäck.',
      tr: 'Evet — SunExpress, Corendon, Pegasus ve diğer taşıyıcıların tek uçuş biletleri Aviasales ve kendi sitelerinde satılır; bagaj hakkını kontrol etmeyi unutmayın.',
    },
  },
  {
    id: 'faq-winter-dlm',
    question: {
      ru: 'Как лучше всего лететь в Даламан зимой (с ноября по март)?',
      en: 'What is the easiest way to reach Dalaman in winter (November – March)?',
      de: 'Wie fliegt man im Winter (November – März) am besten nach Dalaman?',
      tr: 'Kış aylarında (Kasım – Mart) Dalaman’a en kolay nasıl uçulur?',
    },
    answer: {
      ru: 'С ноября по март прямые международные рейсы в Даламан замирают (кроме редких UK-вылетов). Оптимальный путь — брать единый билет с короткой стыковкой в Стамбуле (IST — Turkish Airlines или SAW — Pegasus / AJet). Внутренний перелёт до DLM длится всего 1 час 15 минут и стоит от €35–€60 в одну сторону; между прилётами берите запас на пересадку минимум 2 часа.',
      en: 'Take a 1-stop flight via Istanbul (Turkish Airlines at IST or Pegasus/AJet at SAW). Domestic legs run 10–15 times daily year-round (75 minutes flight time). Leave at least 2 hours between separate self-transfer tickets.',
      de: 'Per 1-Stopp-Verbindung über Istanbul (THY via IST oder Pegasus/AJet via SAW). Der Inlandsflug dauert nur 75 Minuten; bei getrennten Tickets mind. 2 Std. Umsteigezeit einplanen.',
      tr: 'İstanbul (IST veya SAW) üzerinden aktarmalı uçuşlar yıl boyu günde 10–15 seferle 75 dakikada Dalaman’a ulaşır.',
    },
  },
  {
    id: 'faq-istanbul-airport-choice',
    question: {
      ru: 'Через какой аэропорт Стамбула удобнее лететь в Даламан: Новый (IST) или Сабиху Гёкчен (SAW)?',
      en: 'Which Istanbul hub transfers faster to Dalaman: Istanbul Airport (IST) or Sabiha Gökçen (SAW)?',
      de: 'Welcher Istanbuler Flughafen ist beim Umstieg besser: IST oder Sabiha Gökçen (SAW)?',
      tr: 'İstanbul aktarmasında Yeni Havalimanı (IST) mı, Sabiha Gökçen (SAW) mı daha rahat?',
    },
    answer: {
      ru: 'Сабиха Гёкчен (SAW) компактнее, от гейта до гейта идти 15–20 минут, а билеты Pegasus и AJet обычно на 20–35% дешевле. Новый аэропорт (IST) — гигантский хаб Turkish Airlines с большим комфортом, но закладывайте время на длинные переходы и руление самолёта (+25 минут).',
      en: 'Sabiha Gökçen (SAW) is compact with faster gate-to-gate walks and 20–35% lower Pegasus/AJet fares. Istanbul Airport (IST) offers Turkish Airlines’ flagship lounges and full-service comfort, but requires longer walking times between gates.',
      de: 'Sabiha Gökçen (SAW) ist kompakter und bei Pegasus/AJet meist 20–35 % günstiger; der riesige IST punktet mit Turkish-Airlines-Komfort, braucht aber längere Umsteigewege.',
      tr: 'Sabiha Gökçen (SAW) daha kompakt yürüyüş mesafeleri ve uygun Pegasus/AJet biletleri sunar; IST ise THY konforu için idealdir ancak yürüme mesafesi daha uzundur.',
    },
  },
  {
    id: 'faq-delay-compensation',
    question: {
      ru: 'Положена ли денежная компенсация, если рейс или чартер в Даламан задержали больше чем на 3 часа?',
      en: 'Can I claim cash compensation if a flight to or from Dalaman is delayed 3+ hours?',
      de: 'Gibt es Entschädigung bei über 3 Stunden Verspätung nach Dalaman?',
      tr: 'Dalaman uçuşunda 3 saatten fazla gecikme olursa tazminat hakkı var mı?',
    },
    answer: {
      ru: 'Да! При вылете из стран ЕС/UK либо на борту европейских и турецких авиакомпаний действуют регламент EU 261/2004 и турецкий закон SHY-Yolcu — при задержке более 3 часов (или отмене по вине перевозчика) пассажирам положена компенсация от €250 до €600. Проверить свой рейс за прошлые годы можно через сервис Compensair.',
      en: 'Yes — flights departing EU/UK airports or operated under EU 261 / Turkey’s SHY-Yolcu passenger protection rules allow €250–€600 claims for 3h+ carrier-fault delays or cancellations. You can check historical flights via Compensair.',
      de: 'Ja — nach EU-Fluggastrechteverordnung (EU 261/2004) sowie der türkischen SHY-Yolcu-Regelung stehen Ihnen bei über 3 Std. Verspätung oft 250–600 € zu.',
      tr: 'Evet — SHY-Yolcu ve EU 261 yönetmelikleri kapsamında taşıyıcı kaynaklı 3+ saatlik gecikme ve iptallerde yolcuların €250–€600 arası tazminat hakkı doğabilir.',
    },
  },
];
