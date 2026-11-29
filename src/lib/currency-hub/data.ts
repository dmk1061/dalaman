import type {
  AtmNetworkItem,
  CashRequiredSpot,
  CurrencyFaq,
  ExchangeVenueItem,
  LocaleCode,
  MoneyPhrase,
  PaymentCardItem,
} from './types';

// SOURCE [29.11.2026]: Актуальная практика приёма карт в Турции на конец 2026: иностранные Visa/Mastercard, Apple Pay, турецкая сеть Troy/TAM ATM, закрытие сервиса Letim с 30.11.2026, ограничения карт РФ «Мир» и UnionPay (URL: https://www.tcmb.gov.tr, https://www.vakifbank.com.tr, https://www.wise.com)
export const PAYMENT_CARDS_2026: PaymentCardItem[] = [
  {
    id: 'intl-visa-mc',
    audience: 'eu_intl',
    status: 'works',
    title: {
      ru: 'Visa / Mastercard иностранных банков + Apple / Google Pay',
      en: 'Foreign Visa / Mastercard + Apple Pay / Google Pay',
      de: 'Ausländische Visa / Mastercard + Apple / Google Pay',
      tr: 'Yurt Dışı Visa / Mastercard + Apple / Google Pay',
    },
    statusLabel: {
      ru: 'Работает почти везде',
      en: 'Works Coast-Wide',
      de: 'Funktioniert überall',
      tr: 'Her Yerde Geçerli',
    },
    summary: {
      ru: 'Карты банков ЕС, Великобритании, Казахстана, Кыргызстана и других стран (включая Wise, Revolut, Monzo) принимают даже в горных кафе и лавках.',
      en: 'Cards from Europe, UK, US, Kazakhstan, or Kyrgyzstan (including Wise, Revolut, Monzo, Chase) tap smoothly from marina decks to hilltop cafés.',
      de: 'Karten von DKB, N26, Revolut, Wise, UBS oder aus Nachbarländern funktionieren selbst in Bergcafés und kleinen Geschäften problemlos.',
      tr: 'Avrupa, İngiltere ve yurt dışı bankalara ait (Wise, Revolut, Monzo dâhil) Visa/Mastercard ve temassız cüzdanlar sahil genelinde sorunsuz çalışır.',
    },
    tip: {
      ru: 'Перед вылетом включите в приложении банка регион «Турция» и на терминалах ВСЕГДА выбирайте списание в TRY.',
      en: 'Enable Turkey travel flags in your banking app before flying, and ALWAYS choose TRY when prompted on payment terminals.',
      de: 'Vor Abflug das Land „Türkei“ in der App freischalten und am Terminal IMMER in Türkischen Lira (TRY) zahlen.',
      tr: 'Ödeme cihazında kendi para biriminiz (EUR/USD) sorulursa her zaman reddedip TRY seçeneğini onaylayın.',
    },
  },
  {
    id: 'tr-troy-tam',
    audience: 'tr',
    status: 'works',
    title: {
      ru: 'Турецкие карты (Troy / Visa / MC) + сеть TAM ATM',
      en: 'Turkish Bank Cards (Troy / Visa / MC) + TAM ATM Network',
      de: 'Türkische Bankkarten (Troy / Visa / MC) + TAM ATM',
      tr: 'Yurt İçi Kartlar (Troy / Visa / MC) ve TAM ATM Ağı',
    },
    statusLabel: {
      ru: '0% в сети TAM ATM',
      en: '0% Fee at TAM ATMs',
      de: '0 % Gebühr bei TAM ATM',
      tr: 'TAM ATM’de %0 Komisyon',
    },
    summary: {
      ru: 'Для резидентов и владельцев турецких счетов: национальная система Troy и QR-оплата принимаются повсеместно (кроме зарубежных онлайн-сервисов), а единая сеть TAM ATM позволяет снимать наличные без комиссии во всех 7 госбанках.',
      en: 'Local Turkish Troy, Visa/MC cards and QR payments cover 85%+ of daily spend, while state bank holders enjoy free cash access across all 7 TAM ATM partner banks.',
      de: 'Türkische Troy-, Visa-/MC-Karten und QR-Zahlungen werden überall akzeptiert; an TAM-Automaten der 7 Staatsbanken wird gebührenfrei abgehoben.',
      tr: 'Troy dâhil tüm yurt içi kartlar ve QR ödeme %85+ noktada geçer; kamu bankası müşterileri TAM ATM logosuyla komisyonsuz işlem yapar.',
    },
    tip: {
      ru: 'В объединённую сеть TAM входят: Ziraat, VakıfBank, Halkbank, PTT, Ziraat Katılım, Vakıf Katılım и Emlak Katılım.',
      en: 'TAM ATM unites Ziraat, VakıfBank, Halkbank, PTT, Ziraat Katılım, Vakıf Katılım, and Emlak Katılım.',
      de: 'Zu TAM gehören Ziraat, VakıfBank, Halkbank, PTT sowie Ziraat, Vakıf und Emlak Katılım.',
      tr: 'TAM ağı; Ziraat, VakıfBank, Halkbank, PTT, Ziraat Katılım, Vakıf Katılım ve Emlak Katılım’ı birleştirir.',
    },
  },
  {
    id: 'ru-mir',
    audience: 'ru',
    status: 'blocked',
    title: {
      ru: 'Российские карты «Мир» и подсанкционных банков РФ',
      en: 'Russian "Mir" Cards & Sanctioned Russian Banks',
      de: 'Russische „Mir“-Karten & sanktionierte Banken',
      tr: 'Rusya "Mir" Kartları ve Yaptırım Kapsamındaki Bankalar',
    },
    statusLabel: {
      ru: 'Не работают в 2026',
      en: 'Not Accepted (2026)',
      de: 'Nicht akzeptiert (2026)',
      tr: 'Geçerli Değil (2026)',
    },
    summary: {
      ru: 'Платежная система «Мир» полностью отключена всеми турецкими банками — ни оплата в магазинах, ни снятие в банкоматах не проходят.',
      en: 'Turkish banks have completely suspended Russian Mir cards—neither POS checkouts nor ATM withdrawals function.',
      de: 'Alle türkischen Banken haben die Unterstützung für russische Mir-Karten vollständig eingestellt.',
      tr: 'Türkiye’deki bankalar Rus Mir sistemini desteklememektedir; mağaza ve ATM işlemleri geçmez.',
    },
    tip: {
      ru: 'Единственная надёжная опора для туристов из РФ без зарубежной карты — наличные евро или новые «синие» доллары.',
      en: 'Travelers from Russia without a third-country Visa/Mastercard should rely primarily on cash EUR or crisp USD notes.',
      de: 'Reisende aus Russland ohne Drittland-Visa/Mastercard müssen Bargeld in Euro oder US-Dollar mitbringen.',
      tr: 'Rusya’dan gelecek misafirler üçüncü ülke kartı yoksa nakit Euro veya temiz Dolar getirmelidir.',
    },
  },
  {
    id: 'ru-letim',
    audience: 'ru',
    status: 'blocked',
    title: {
      ru: 'Виртуальные карты / кошелёк Letim',
      en: 'Letim Digital Wallet & Virtual Cards',
      de: 'Letim Digital Wallet & Virtuelle Karten',
      tr: 'Letim Dijital Cüzdan ve Sanal Kart',
    },
    statusLabel: {
      ru: 'Закрывается 30.11.2026',
      en: 'Shutting Down 30 Nov 2026',
      de: 'Eingestellt ab 30.11.2026',
      tr: '30.11.2026 İtibarıyla Kapalı',
    },
    summary: {
      ru: 'Популярный у российских туристов сервис Letim официально прекращает работу с 30 ноября 2026 года. Планировать оплату и снятие наличных через него больше нельзя.',
      en: 'Previously popular among Russian visitors for QR/Troy payments in Turkey, Letim officially ceases operations on November 30, 2026.',
      de: 'Der bisher von russischen Reisenden genutzte Dienst Letim stellt seinen Betrieb zum 30. November 2026 ein.',
      tr: 'Rus turistlerin sık kullandığı Letim ödeme servisi 30 Kasım 2026 itibarıyla faaliyetini sonlandırmaktadır.',
    },
    tip: {
      ru: 'Не пополняйте старые кошельки впрок — закладывайте бюджет в наличных EUR/USD или картах дружественных стран (Казахстан/Кыргызстан).',
      en: 'Do not load funds onto legacy wallets—carry physical EUR/USD cash or third-country Visa/Mastercard instead.',
      de: 'Keine alten Wallets mehr aufladen — auf Bargeld oder Visa/Mastercard aus Drittländern umsteigen.',
      tr: 'Yedek ödeme yöntemi olarak mutlaka nakit döviz veya uluslararası Visa/Mastercard bulundurun.',
    },
  },
  {
    id: 'ru-unionpay',
    audience: 'ru',
    status: 'limited',
    title: {
      ru: 'Российский UnionPay (несанкционные банки)',
      en: 'Russian-Issued UnionPay Cards',
      de: 'Russische UnionPay-Karten',
      tr: 'Rusya Çıkışlı UnionPay Kartlar',
    },
    statusLabel: {
      ru: 'Точечно и нестабильно',
      en: 'Spotty / Unreliable',
      de: 'Sehr unzuverlässig',
      tr: 'Kısıtlı / İstikrarsız',
    },
    summary: {
      ru: 'Карты подсанкционных банков не работают сразу. У несанкционных банков (например, РСХБ / АТБ) приём зависит от конкретного терминала и часто даёт отказы с заметной конвертацией.',
      en: 'Cards from sanctioned issuers fail outright; non-sanctioned issuers work sporadically at select ATMs/terminals with steep FX spreads.',
      de: 'Nur wenige nicht-sanktionierte Banken funktionieren vereinzelt — mit hoher Ausfallrate und schwachen Kursen.',
      tr: 'Yaptırım dışındaki birkaç banka kartı belirli ATM’lerde çalışsa da yüksek ret oranı ve kur farkı görülür.',
    },
    tip: {
      ru: 'Используйте UnionPay только как второстепенную подстраховку, никогда не полагайтесь на неё как на единственный способ оплаты.',
      en: 'Treat UnionPay strictly as an emergency backup alongside primary cash reserves.',
      de: 'Nie als einzige Zahlungsmethode einplanen, sondern immer mit ausreichend Bargeld kombinieren.',
      tr: 'Tek başına güvenmeyin; mutlaka yeterli nakit dövizle birlikte yedek olarak taşıyın.',
    },
  },
  {
    id: 'de-girocard',
    audience: 'eu_intl',
    status: 'limited',
    title: {
      ru: 'Немецкая Girocard / V-Pay (без ко-бренда Visa/MC)',
      en: 'German Girocard / V-Pay Debit Cards',
      de: 'Deutsche Girocard / reine V-Pay-Karten',
      tr: 'Almanya Girocard / V-Pay Kartları',
    },
    statusLabel: {
      ru: 'Редкий приём',
      en: 'Limited Acceptance',
      de: 'Selten akzeptiert',
      tr: 'Kısıtlı Kabul',
    },
    summary: {
      ru: 'Чистая локальная Girocard во многих курортных терминалах Фетхие и Каша отклоняется — нужна полноценная кредитная или дебетовая карта Visa / Mastercard.',
      en: 'Standalone domestic Girocards without Visa/Mastercard co-badging often fail at resort terminals and ATMs.',
      de: 'Reine Girocards oder manche V-Pay-Karten werden an vielen Kassen in Muğla abgelehnt — unbedingt Visa/Mastercard einstecken.',
      tr: 'Almanya’dan gelen gurbetçiler ve turistler için Visa/Mastercard özelliği olmayan sade Girocard cihazlarda reddedilebilir.',
    },
    tip: {
      ru: 'Проверьте перед поездкой наличие логотипа Visa или Mastercard на карте (или привяжите карту к Apple/Google Pay).',
      en: 'Make sure your travel card carries a Visa or Mastercard logo before boarding.',
      de: 'Ideal sind echte Kredit- oder Debitkarten wie DKB Visa, N26, Revolut oder Wise.',
      tr: 'Seyahat öncesi kartınızda Visa veya Mastercard logosu bulunduğundan emin olun.',
    },
  },
];

// SOURCE [29.11.2026]: Тарифы и условия снятия наличных с иностранных карт в турецких банкоматах (PTTMatik, Halkbank, Ziraat, VakıfBank, частные банки, Euronet) (URL: https://www.atmfeesaver.com, https://www.vakifbank.com.tr, https://www.wise.com)
export const ATM_NETWORKS_2026: AtmNetworkItem[] = [
  {
    id: 'atm-ptt',
    tier: 'recommended',
    bankNames: 'PTT (PTTMatik)',
    foreignCardFee: {
      ru: 'Часто 0% (лучший выбор)',
      en: 'Frequently 0% operator fee',
      de: 'Oft 0 % Automaten-Gebühr',
      tr: 'Yabancı kartta sıkça %0',
    },
    localCardFee: {
      ru: '0% (участник TAM ATM)',
      en: '0% (TAM ATM partner)',
      de: '0 % (TAM ATM Verbund)',
      tr: '%0 (TAM ATM üyesi)',
    },
    verdict: {
      ru: 'Жёлтые банкоматы почты PTT в центре Даламана, Фетхие, Дальяна и Каша — фаворит путешественников с Wise/Revolut и иностранными картами. Главное — отказаться от DCC.',
      en: 'Bright yellow post-office ATMs are travelers’ top choice for 0% operator surcharges—just decline DCC and bill strictly in TRY.',
      de: 'Gelbe Post-Automaten (PTTMatik) sind die erste Wahl für kostenlose Abhebungen — unbedingt DCC ablehnen und TRY wählen.',
      tr: 'Sarı PTTMatik cihazları yabancı kartlarda genellikle ek ücret yansıtmaz; yalnızca ekranda TL seçeneğini seçmek gerekir.',
    },
  },
  {
    id: 'atm-halkbank',
    tier: 'recommended',
    bankNames: 'Halkbank (Bank24)',
    foreignCardFee: {
      ru: 'Часто 0% (проверять экран)',
      en: 'Often 0% (verify prompt)',
      de: 'Oft 0 % (Display prüfen)',
      tr: 'Çoğunlukla %0 (ekranı okuyun)',
    },
    localCardFee: {
      ru: '0% (участник TAM ATM)',
      en: '0% (TAM ATM partner)',
      de: '0 % (TAM ATM Verbund)',
      tr: '%0 (TAM ATM üyesi)',
    },
    verdict: {
      ru: 'Госбанк с мягкой политикой к зарубежным дебетовым картам; банкоматы есть на главных улицах всех курортов.',
      en: 'State bank well known for zero or low foreign card operator surcharges; check the final confirmation screen carefully.',
      de: 'Staatliche Bank mit sehr fairen Konditionen für ausländische Debitkarten in fast jedem Ortszentrum.',
      tr: 'Devlet bankası olarak yabancı kartlarda da genellikle düşük veya sıfır komisyon sunar.',
    },
  },
  {
    id: 'atm-ziraat-vakif',
    tier: 'caution',
    bankNames: 'Ziraat Bankası & VakıfBank (TAM ATM)',
    foreignCardFee: {
      ru: '0–8% (зависит от карты)',
      en: '0–8% (varies by issuer)',
      de: '0–8 % (je nach Karte)',
      tr: '%0–8 arası (karta göre)',
    },
    localCardFee: {
      ru: '0% для карт госбанков (TAM)',
      en: '0% for Turkish state cards',
      de: '0 % für türkische Staatskarten',
      tr: 'Kamu kartlarına %0 (TAM)',
    },
    verdict: {
      ru: 'Самая широкая сеть в провинции Мугла (даже в небольших посёлках). Для турецких карт в сети TAM — 0%, для иностранных карт иногда начисляет небольшую комиссию — проверяйте экран перед подтверждением.',
      en: 'Turkey’s densest ATM grid. Zero-fee via TAM ATM for Turkish state cards; some terminals prompt a moderate fee on foreign cards—cancel if it looks high.',
      de: 'Dichtestes Netz selbst in Dörfern. Manche Terminals zeigen bei Auslandskarten eine kleine Gebühr an — vor Bestätigung prüfen.',
      tr: 'Muğla’daki en yaygın ağ; yerel kamu kartlarında tamamen ücretsizdir, yabancı kartlarda ekrandaki uyarıyı kontrol edin.',
    },
  },
  {
    id: 'atm-private',
    tier: 'caution',
    bankNames: 'Akbank, Yapı Kredi, Garanti BBVA, DenizBank, İş Bankası',
    foreignCardFee: {
      ru: '5–10%+ комиссии банкомата',
      en: '5–10%+ ATM operator fee',
      de: '5–10 %+ Automatengebühr',
      tr: '%5–10+ yabancı kart komisyonu',
    },
    localCardFee: {
      ru: 'Бесплатно только «своим»',
      en: 'Free only for own clients',
      de: 'Nur für eigene Kunden gratis',
      tr: 'Yalnızca kendi müşterisine ücretsiz',
    },
    verdict: {
      ru: 'Частные коммерческие банки почти всегда берут заметный процент с иностранных карт мелким шрифтом перед выдачей наличных. Если PTT или Halkbank рядом — лучше пройти 100 метров.',
      en: 'Private commercial banks routinely slap 5–10%+ surcharges onto foreign cards before dispensing cash. Walk to PTT or Halkbank instead.',
      de: 'Private Geschäftsbanken verlangen bei Auslandskarten fast immer 5–10 % oder mehr Direktgebühr.',
      tr: 'Özel bankalar yurt dışı kartlarda yüksek çekim ücreti uygular; PTT veya kamu ATM’lerini tercih etmek daha hesaplıdır.',
    },
  },
  {
    id: 'atm-euronet',
    tier: 'avoid',
    bankNames: 'Euronet (сине-жёлтые уличные киоски)',
    foreignCardFee: {
      ru: 'ДО 10–14% + агрессивный DCC',
      en: 'AVOID: up to 10–14% + DCC trap',
      de: 'MEIDEN: bis 10–14 % + DCC-Falle',
      tr: 'KAÇININ: yüksek kur + %10–14 fark',
    },
    localCardFee: {
      ru: 'Платный для всех',
      en: 'Fee-heavy for all cards',
      de: 'Teuer für alle Karten',
      tr: 'Yüksek işlem komisyonu',
    },
    verdict: {
      ru: 'Отдельно стоящие туристические банкоматы в маринах Фетхие, Мармариса и Олюдениза: навязанный курс, огромная фиксированная надбавка и хитрые меню отказа. Пользуйтесь только банкоматами при реальных банках!',
      en: 'Standalone blue-and-yellow street boxes in resort strips combine steep withdrawal surcharges with predatory exchange rates. Only use bank-branded ATMs.',
      de: 'Freistehende blau-gelbe Automaten an Promenaden kombinieren hohe Gebühren mit extrem schlechten Wechselkursen.',
      tr: 'Sahil ve marina önlerindeki bağımsız turistik ATM’ler yüksek komisyon ve kötü kur uygular; banka şubesi ATM’lerini kullanın.',
    },
  },
];

// SOURCE [29.11.2026]: Практика обмена наличных на побережье Муглы и в аэропорту DLM (URL: https://www.dalamanairport.aero, https://www.tcmb.gov.tr)
export const EXCHANGE_VENUES_2026: ExchangeVenueItem[] = [
  {
    id: 'venue-doviz',
    rankBadge: { ru: '№ 1 · ЛУЧШИЙ КУРС', en: '#1 · BEST RATE', de: 'NR. 1 · BESTER KURS', tr: '1 NUMARA · EN İYİ KUR' },
    tone: 'best',
    title: {
      ru: 'Лицензированные обменники Döviz Bürosu в центре городов',
      en: 'Licensed Town Döviz Bürosu Booths',
      de: 'Lizenzierte Döviz-Wechselstuben im Zentrum',
      tr: 'İlçe Merkezlerindeki Yetkili Döviz Büroları',
    },
    spreadNote: {
      ru: 'Комиссия 0% · Спред покупки/продажи 1–3%',
      en: '0% commission · 1–3% tight spread',
      de: '0 % Gebühr · 1–3 % Kursspanne',
      tr: '%0 komisyon · %1–3 dar alış-satış makası',
    },
    description: {
      ru: 'Жёлтые и синие вывески DÖVİZ на центральных улицах Даламана, Фетхие (вокруг Паспатура и рынка), Мармариса и Каша. Комиссию не берут; перед обменом просто сверьте 2–3 соседних табло с биржевым курсом на телефоне.',
      en: 'Look for official DÖVİZ storefronts in Dalaman, Fethiye, Marmaris, and Kaş centers. Zero commission and tight spreads—glance at two neighboring boards before swapping.',
      de: 'Achten Sie auf offizielle DÖVİZ-Schilder in Dalaman, Fethiye, Marmaris oder Kaş. Keine Extra-Gebühr; ein kurzer Vergleich zweier Nachbarbüdchen lohnt sich.',
      tr: 'Dalaman, Fethiye, Marmaris ve Kaş çarşılarındaki sarı-mavi DÖVİZ büroları komisyonsuz ve en dar makasla bozum yapar.',
    },
  },
  {
    id: 'venue-ptt-bank',
    rankBadge: { ru: '№ 2 · НАДЁЖНО', en: '#2 · RELIABLE', de: 'NR. 2 · SOLIDE', tr: '2 NUMARA · GÜVENİLİR' },
    tone: 'ok',
    title: {
      ru: 'Отделения почты PTT и офисы банков',
      en: 'PTT Post Offices & Physical Bank Branches',
      de: 'Postämter (PTT) & Bankfilialen',
      tr: 'PTT Şubeleri ve Banka Gişeleri',
    },
    spreadNote: {
      ru: 'Официальный курс · Бывают очереди и обед 12:30–13:30',
      en: 'Fair rate · Queues & lunch break 12:30–13:30',
      de: 'Guter Kurs · Wartezeiten & Mittagspause',
      tr: 'Resmi kur · Sıra ve öğle molası (12:30–13:30)',
    },
    description: {
      ru: 'Хороший запасной вариант в небольших городках вроде Кёйджегиза или Дальяна, если обменник закрыт. Всегда берите с собой оригинал загранпаспорта.',
      en: 'Trustworthy backup in smaller towns such as Köyceğiz or Dalyan. Bring your physical passport for counter registration.',
      de: 'Verlässliche Alternative in kleineren Orten wie Köyceğiz oder Dalyan; Reisepass am Schalter nicht vergessen.',
      tr: 'Küçük beldelerde güvenilir alternatif; gişe işlemleri için yanınızda kimlik/pasaport bulundurun.',
    },
  },
  {
    id: 'venue-hotels',
    rankBadge: { ru: '№ 3 · НЕВЫГОДНО', en: '#3 · HIGH SPREAD', de: 'NR. 3 · TEUER', tr: '3 NUMARA · DÜŞÜK KUR' },
    tone: 'poor',
    title: {
      ru: 'Ресепшн отелей и уличные экскурсионные лавки',
      en: 'Hotel Receptions & Tour Kiosks',
      de: 'Hotelrezeptionen & Ausflugsbüros',
      tr: 'Otel Resepsiyonları ve Tur Stantları',
    },
    spreadNote: {
      ru: 'Скрытая переплата 5–10% на курсе',
      en: 'Hidden 5–10% exchange markup',
      de: '5–10 % Kursabschlag',
      tr: '%5–10 civarı kur kaybı',
    },
    description: {
      ru: 'Разменивать стоит только пару десятков евро в экстренной ситуации поздно вечером, но никогда не меняйте здесь бюджет на неделю.',
      en: 'Fine only in a midnight emergency for bus change—never swap your weekly cash stash here.',
      de: 'Nur im Notfall für Kleingeld nutzen, niemals größere Beträge wechseln.',
      tr: 'Yalnızca gece acil bozuk para ihtiyacında kullanılmalı; yüksek tutar bozdurulmamalıdır.',
    },
  },
  {
    id: 'venue-airport-dlm',
    rankBadge: { ru: '№ 4 · ТОЛЬКО МЕЛОЧЬ', en: '#4 · BUS FARE ONLY', de: 'NR. 4 · NUR KLEINGELD', tr: '4 NUMARA · ZORUNLU DEĞİLSE HAYIR' },
    tone: 'worst',
    title: {
      ru: 'Обменники в аэропорту Даламан (DLM)',
      en: 'Dalaman Airport (DLM) Arrival Kiosks',
      de: 'Wechselstuben am Flughafen Dalaman (DLM)',
      tr: 'Dalaman Havalimanı (DLM) Döviz Gişeleri',
    },
    spreadNote: {
      ru: 'Самый слабый курс на побережье (-8–12%)',
      en: 'Weakest rate on the coast (-8–12%)',
      de: 'Schlechtester Kurs der Region (-8–12 %)',
      tr: 'Kıyıdaki en açık makas (-%8–12 fark)',
    },
    description: {
      ru: 'Поменяйте в DLM не больше 20–30 € на воду и проезд (а ещё лучше — оплатите автобус MUTTAŞ или такси DLM картой / по фиксированному стенду, и поменяйте основную сумму уже в городе).',
      en: 'Exchange no more than €20–30 at DLM (or simply pay the MUTTAŞ shuttle by card outside T1) and swap the rest at a town Döviz.',
      de: 'Maximal 20–30 € am DLM tauschen (den MUTTAŞ-Shuttle vor T1 kann man auch mit Karte zahlen) und den Rest im Ort wechseln.',
      tr: 'Zorunlu kalmadıkça DLM içinde büyük döviz bozdurmayın; MUTTAŞ otobüsünde kart geçer, ana tutarı ilçe merkezinde bozdurun.',
    },
  },
];

export const CASH_REQUIRED_SPOTS: CashRequiredSpot[] = [
  {
    id: 'cash-dolmus',
    kind: 'cash_only',
    title: {
      ru: 'Районные долмуши (особенно Дальян, Олюдениз, Каш)',
      en: 'Rural Dolmuş Minibuses (Dalyan, Mountain Villages & Kaş)',
      de: 'Private Dolmuş-Kleinbusse (Dalyan, Bergdörfer & Kaş)',
      tr: 'İlçe ve Köy Dolmuşları (Dalyan, Faralya, Kaş hattı)',
    },
    detail: {
      ru: 'Хотя муниципальные автобусы MUTTAŞ берут MuğlaKart и карты NFC, на частных маршрутах и в провинции Анталья (Каш/Калкан) часто принимают только мелкие лиры 50–200 ₺.',
      en: 'While municipal MUTTAŞ coaches accept cards, private village cooperatives and Kaş lines regularly take TRY cash only.',
      de: 'Städtische MUTTAŞ-Busse nehmen Karten, private Dolmuşse und Kaş-Linien verlangen oft passendes Bargeld.',
      tr: 'Belediye araçlarında kart geçse de bazı ilçe kooperatiflerinde ve Kaş hattında yalnızca nakit TL geçer.',
    },
  },
  {
    id: 'cash-pazar',
    kind: 'cash_only',
    title: {
      ru: 'Фермерские рынки (Pazar) и палатки гёзлеме',
      en: 'Weekly Farmers’ Pazars & Gözleme Tents',
      de: 'Wochenmärkte (Pazar) & Gözleme-Stände',
      tr: 'Haftalık Halk Pazarları ve Gözleme Çadırları',
    },
    detail: {
      ru: 'Помидоры, сыр, фрукты с машин фермеров и горячие лепёшки гёзлеме (70–150 ₺) продаются почти исключительно за бумажные лиры; платить евро невыгодно из-за округления.',
      en: 'Produce farmers and griddle cooks (70–150 ₺ gözleme) work cash-only in Lira; keep crisp 50–200 ₺ bills handy.',
      de: 'Bauernstände und Gözleme-Zelte rechnen fast nur in Bar-Lira ab — kleine Scheine bereithalten.',
      tr: 'Üretici tezgâhları ve pazar gözlemecileri nakit TL ile çalışır; cüzdanda 50–200 ₺ bulundurmak şarttır.',
    },
  },
  {
    id: 'cash-boats',
    kind: 'cash_only',
    title: {
      ru: 'Водные такси (Дальян–Изтузу, Фетхие–Чалыш, Мармарис–Турунч)',
      en: 'Cooperative Water Taxis & River Boats',
      de: 'Wassertaxis & Flussboote (Dalyan / Çalış / Turunç)',
      tr: 'Kooperatif Deniz Taksileri ve Nehir Tekneleri',
    },
    detail: {
      ru: 'На деревянных лодочных причалах терминалов часто нет — билеты покупаются у капитана или в кассе за наличные.',
      en: 'Wooden jetty booths and boat captains collect cash per ride before departure.',
      de: 'Am Holzsteg oder direkt beim Kapitän wird in der Regel bar gezahlt.',
      tr: 'İskele gişelerinde veya tekne içinde çoğunlukla nakit ödeme alınır.',
    },
  },
  {
    id: 'cash-tips',
    kind: 'cash_only',
    title: {
      ru: 'Чаевые командам яхт, носильщикам, водителям и горничным',
      en: 'Tips for Boat Crews, Drivers & Housekeeping',
      de: 'Trinkgeld für Bootscrews, Fahrer & Reinigungspersonal',
      tr: 'Tekne Mürettebatı, Şoför ve Kat Hizmetleri Bahşişleri',
    },
    detail: {
      ru: 'Даже если сервис включён или оплачен картой, небольшие купюры по 50–200 ₺ (или 2–5 €) всегда к месту.',
      en: 'Cash bills of 50–200 ₺ are appreciated when leaving luggage help or thanking excursion crews.',
      de: 'Scheine über 50–200 ₺ sind ideal für Kofferträger, Ausflugsboote und Zimmermädchen.',
      tr: 'Küçük 50–200 ₺ banknotlar tur ve otel personeline bahşiş için pratiktir.',
    },
  },
  {
    id: 'card-tunnel',
    kind: 'card_only',
    title: {
      ru: 'А ВОТ ЗДЕСЬ НАЛИЧНЫЕ НЕ БЕРУТ: платный тоннель Гёджек (75 ₺)',
      en: 'NO CASH ACCEPTED HERE: Göcek Toll Tunnel (75 ₺)',
      de: 'KEIN BARGELD AKZEPTIERT: Göcek-Mauttunnel (75 ₺)',
      tr: 'BURADA NAKİT GEÇMEZ: Göcek Tüneli Geçiş Ücreti (75 ₺)',
    },
    detail: {
      ru: 'На шлагбаумах тоннеля между Даламаном и Фетхие наличные лиры не принимаются — проезд списывается либо через наклейку HGS прокатного авто, либо бесконтактной картой на ручном терминале.',
      en: 'Toll booths between Dalaman and Fethiye refuse cash entirely—rental cars pay via windshield HGS tag or by tapping a contactless bank card with the attendant.',
      de: 'An der Mautschranke wird kein Bargeld genommen: Zahlung nur über den HGS-Sticker des Mietwagens oder per Kontaktlos-Karte beim Personal.',
      tr: 'Dalaman–Fethiye arasındaki Göcek Tüneli gişelerinde nakit alınmaz; kiralık araç HGS’si veya görevlinin temassız POS’u kullanılır.',
    },
  },
];

export const MONEY_PHRASES: MoneyPhrase[] = [
  {
    id: 'phr-try',
    turkish: 'Türk Lirası olarak çekin, lütfen.',
    pronunciation: 'Тюрк Лирасы́ олара́к чеки́н, лю́тфен.',
    meaning: {
      ru: 'Спишите в турецких лирах, пожалуйста (защита от DCC на кассе)',
      en: 'Please charge in Turkish Lira (prevents restaurant DCC markups)',
      de: 'Bitte in Türkischen Lira abbuchen (Schutz vor DCC)',
      tr: 'POS cihazında kur çevrimi yerine doğrudan TL çekilmesini isteme',
    },
  },
  {
    id: 'phr-card',
    turkish: 'Temassız kart geçiyor mu?',
    pronunciation: 'Темассы́з карт гечиё́р му?',
    meaning: {
      ru: 'Принимаете бесконтактную карту?',
      en: 'Do you accept contactless bank cards?',
      de: 'Kann man hier kontaktlos mit Karte zahlen?',
      tr: 'Temassız banka/kredi kartı geçerliliğini sorma',
    },
  },
  {
    id: 'phr-commission',
    turkish: 'Komisyon var mı?',
    pronunciation: 'Комисьо́н вар мы?',
    meaning: {
      ru: 'Есть ли комиссия за обмен / операцию?',
      en: 'Is there any extra commission fee?',
      de: 'Fällt eine zusätzliche Gebühr an?',
      tr: 'Bozum veya işlem komisyonu olup olmadığını sorma',
    },
  },
  {
    id: 'phr-change',
    turkish: 'Bozuk paranız var mı?',
    pronunciation: 'Бозу́к параны́з вар мы?',
    meaning: {
      ru: 'Есть ли у вас сдача / размен? (актуально для 200 ₺ утром)',
      en: 'Do you have small change? (handy when breaking 200 ₺ bills)',
      de: 'Haben Sie Wechselgeld? (wichtig bei 200-₺-Scheinen)',
      tr: 'Büyük banknotu bozdururken bozuk para sorma',
    },
  },
  {
    id: 'phr-receipt',
    turkish: 'Fiş alabilir miyim?',
    pronunciation: 'Фиш алабили́р мийи́м?',
    meaning: {
      ru: 'Можно чек / квитанцию об обмене или оплате?',
      en: 'May I have the receipt / exchange slip?',
      de: 'Kann ich bitte die Quittung / den Wechselbeleg haben?',
      tr: 'Ödeme fişi veya döviz bozum makbuzu isteme',
    },
  },
];

export const CURRENCY_FAQS: CurrencyFaq[] = [
  {
    id: 'faq-200-stack',
    question: {
      ru: 'Почему при обмене 300–400 € выдают огромную пачку купюр?',
      en: 'Why do exchange booths hand over such a massive stack of notes for €300–400?',
      de: 'Warum bekommt man für 300–400 € ein riesiges Bündel Geldscheine?',
      tr: 'Yüksek tutar bozdurduğumda neden çok kalın bir banknot destesi veriliyor?',
    },
    answer: {
      ru: 'Крупнейшая банкнота Центробанка Турции (TCMB) по-прежнему 200 ₺ — это менее 4–5 € за одну бумажку. Поэтому при обмене 400 € кассир выдаст около 80–110 купюр. Не меняйте весь бюджет разом: меняйте по 100–150 € для наличных трат и чаще платите картой.',
      en: 'Turkey’s largest circulating note remains the 200 ₺ bill (worth only ~€4–5). Swapping €400 all at once leaves you carrying 80–110 banknotes—so convert smaller €100–150 batches for markets/dolmuş vans and tap cards elsewhere.',
      de: 'Die größte türkische Banknote ist weiterhin der 200-₺-Schein (unter 5 € Wert). Für 400 € erhalten Sie also schnell rund 80–110 Scheine — tauschen Sie besser kleinere Tranchen nach.',
      tr: 'Tedavüldeki en büyük banknot hâlâ 200 ₺ olduğu için döviz bozdururken büyük bir deste oluşur; günlük harcamalarda temassız kart veya QR kullanıp ihtiyaca göre nakit taşımak en pratiktir.',
    },
  },
  {
    id: 'faq-old-dollars',
    question: {
      ru: 'Правда ли, что в Турции не берут старые «белые» доллары до 2013 года и 500 €?',
      en: 'Do Turkish exchange offices reject older "white" $100 bills and €500 notes?',
      de: 'Werden ältere US-Dollarscheine (vor 2013) und 500-€-Noten in der Türkei abgelehnt?',
      tr: 'Eski seri dolar banknotları ve 500 € kupürleri döviz bürolarında sorun çıkarıyor mu?',
    },
    answer: {
      ru: 'Хотя часть крупных турецких банков после обновления счётных машин в 2025–2026 годах вновь принимает до-2009 доллары, многие уличные Döviz Bürosu на курортах до сих пор отказываются брать потёртые, штампованные или «белые» 100 $ (либо занижают курс). Везите новые «синие» доллары (от 2013 г.) без сгибов или евро купюрами по 20, 50 и 100 € — купюру 500 € в лавках почти нигде не разменяют.',
      en: 'While several Turkish banks resumed taking pre-2009 dollars after machine upgrades, coastal Döviz booths still frequently refuse or discount worn/stamped "white" $100 bills. Pack crisp post-2013 blue-stripe $100 notes or €20/50/100 bills (avoid €500 notes).',
      de: 'Auch wenn einige Banken nach Software-Updates ältere Dollar wieder annehmen, lehnen viele Küsten-Wechselstuben abgenutzte oder ältere „weiße“ 100-$-Scheine weiterhin ab. Nehmen Sie am besten neue „blaue“ 100-$-Noten oder 20/50/100-€-Scheine mit (keine 500-€-Noten).',
      tr: 'Bankalar yeni cihaz güncellemeleriyle eski serileri almaya başlasa da tatil beldelerindeki döviz büroları yıpranmış veya eski seri 100 $ banknotlarda hâlâ seçici davranabilir; temiz yeni seri mavi 100 $ veya 20–100 € tercih edin.',
    },
  },
  {
    id: 'faq-letim-ru',
    question: {
      ru: 'Что делать туристам из России после закрытия Letim в конце 2026 года?',
      en: 'How should travelers from Russia pay in Turkey now that Letim is shutting down?',
      de: 'Wie zahlen Reisende aus Russland nach der Schließung von Letim Ende 2026?',
      tr: 'Rusya’dan gelen misafirler Letim kapandıktan sonra nasıl ödeme yapabilir?',
    },
    answer: {
      ru: 'Карты «Мир» не работают, сервис Letim закрывается 30 ноября 2026 года, а UnionPay российских банков срабатывает редко и нестабильно. Самая надёжная связка: взять основной бюджет наличными евро или новыми долларами США (менять частями в уличных Döviz) + при наличии использовать карту Visa/Mastercard банка СНГ (Казахстан, Кыргызстан, Армения и др.).',
      en: 'Mir is offline, Letim terminates on 30 November 2026, and Russian UnionPay fails frequently. Carry crisp EUR or new USD cash (swapped gradually at town Döviz booths) plus a Visa/Mastercard issued by a non-Russian CIS bank if available.',
      de: 'Mir funktioniert nicht, Letim schließt am 30.11.2026 und UnionPay bleibt unzuverlässig. Nehmen Sie am besten Euro oder neue US-Dollar in bar mit plus ggf. eine Visa/Mastercard aus Drittstaaten.',
      tr: 'Mir geçersiz ve Letim 30 Kasım 2026’da kapandığından, nakit Euro/yeni seri Dolar getirip çarşıdaki döviz bürolarında bozdurmak veya üçüncü ülke Visa/Mastercard kullanmak tek kesin çözümdür.',
    },
  },
  {
    id: 'faq-dcc-meaning',
    question: {
      ru: 'Что точно нажимать на экране банкомата или терминала, чтобы не потерять 8–14%?',
      en: 'What exact button prevents the 8–14% DCC loss on Turkish ATMs and POS terminals?',
      de: 'Welche Taste am Geldautomaten und Kartenterminal verhindert den 8–14 % DCC-Verlust?',
      tr: 'ATM ve POS ekranında %8–14 kur kaybını önlemek için hangi seçenek seçilmelidir?',
    },
    answer: {
      ru: 'Когда банкомат или терминал в ресторане спрашивает: «Хотите списание по фиксированному курсу в EUR / USD?» — это ловушка DCC (Dynamic Currency Conversion). Всегда нажимайте «Decline Conversion / Continue without conversion / Charge in TRY (Türk Lirası)».',
      en: 'Whenever a card machine or ATM offers a "Guaranteed Rate in EUR/USD/GBP", reject it—that is Dynamic Currency Conversion adding an 8–14% hidden margin. Always choose "Without Conversion" / "Debit in TRY".',
      de: 'Bietet das Display eine „garantierte Umrechnung in EUR/CHF“, immer ablehnen und „Ohne Umrechnung / in TRY belasten“ drücken — sonst kassiert der Betreiber 8–14 % Aufschlag.',
      tr: 'Yabancı kartınızla ödeme veya çekim yaparken ekran size kendi para biriminizde sabit kur önerirse mutlaka reddedip «Without Conversion / TRY olarak öde» seçeneğine basın.',
    },
  },
  {
    id: 'faq-best-atm',
    question: {
      ru: 'В каких банкоматах снимать деньги с иностранной карты с минимальной комиссией?',
      en: 'Which ATMs charge the lowest fees on foreign cards?',
      de: 'Welche Geldautomaten erheben bei Auslandskarten die geringsten Gebühren?',
      tr: 'Yabancı kartlarla en düşük komisyonlu nakit çekim hangi ATM’lerden yapılır?',
    },
    answer: {
      ru: 'Самые лояльные к иностранным картам — жёлтые банкоматы почты PTT (PTTMatik) и Halkbank (часто 0% комиссии оператора), затем госбанки Ziraat и VakıfBank. Частные банки (Akbank, Yapı Kredi, DenizBank) берут ~5–10%+, а отдельно стоящие сине-жёлтые Euronet — до 10–14%. Для турецких же карт 7 госбанков бесплатна вся сеть TAM ATM.',
      en: 'Yellow PTTMatik (post office) and Halkbank ATMs most consistently show 0% local operator surcharges, followed by state banks Ziraat and VakıfBank. Skip private bank machines (5–10%+) and never use standalone blue-yellow Euronet kiosks.',
      de: 'Gelbe PTT-Automaten und Halkbank erheben meist 0 % Betreibergebühr, gefolgt von Ziraat & VakıfBank. Private Banken und Euronet-Automaten besser meiden.',
      tr: 'Yabancı kartlarda PTTMatik ve Halkbank çoğunlukla %0 işlem ücreti alır; özel bankalar ve sahildeki Euronet cihazlarından uzak durmak gerekir. Yerel kamu kartlarında TAM ATM ücretsizdir.',
    },
  },
  {
    id: 'faq-euro-on-coast',
    question: {
      ru: 'Принимают ли на курортах евро напрямую и выгодно ли ими расплачиваться?',
      en: 'Can I pay directly in Euro notes on the coast, and is it worth it?',
      de: 'Kann man an der Küste direkt in Euro zahlen und lohnt sich das?',
      tr: 'Tatil beldelerinde doğrudan Euro ile ödeme yapılır mı, avantajlı mıdır?',
    },
    answer: {
      ru: 'Евро принимают почти везде, а дайв-центры, яхтенные чартеры, параглайдинг и кооперативное такси из аэропорта DLM вообще изначально выставляют прайс в евро — там платить в EUR честно и удобно. Но в супермаркетах, кафе и на рынках цена в лирах пересчитывается продавцом в евро по округлённому завышенному курсу с потерей 5–15%, поэтому для повседневных покупок всегда выгоднее лиры или карта в TRY.',
      en: 'Diving centers, boat charters, paragliding, and DLM cooperative airport taxis quote directly in Euros—paying EUR there makes total sense. In shops, restaurants, and Pazars, paying EUR loses 5–15% on rough rounding, so always pay in TRY.',
      de: 'Für Flughafentaxis, Bootstouren und Tauchschulen sind Europreise üblich. Im Supermarkt, Café oder Basar verliert man durch Aufrundung 5–15 % — dort immer in TRY zahlen.',
      tr: 'Dalış, yamaç paraşütü, tekne kiralama ve DLM taksilerinde Euro fiyatları doğrudan geçerlidir; ancak market, pazar ve restoranlarda küsürat farkı yüzünden daima TL ile ödemek daha kârlıdır.',
    },
  },
];

export function resolveCurrencyLocale(raw?: string): LocaleCode {
  return ['ru', 'en', 'de', 'tr'].includes(raw || '') ? (raw as LocaleCode) : 'en';
}
