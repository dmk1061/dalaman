"use client";

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  FaArrowRight,
  FaBan,
  FaCalculator,
  FaCheckCircle,
  FaChevronDown,
  FaCoins,
  FaCommentDots,
  FaCreditCard,
  FaExclamationTriangle,
  FaMoneyBillWave,
  FaShieldAlt,
  FaTimesCircle,
  FaUniversity,
} from 'react-icons/fa';
import {
  ATM_NETWORKS_2026,
  CASH_REQUIRED_SPOTS,
  CURRENCY_FAQS,
  EXCHANGE_VENUES_2026,
  MONEY_PHRASES,
  PAYMENT_CARDS_2026,
  resolveCurrencyLocale,
  type CardAudience,
  type CardStatus,
  type LocaleCode,
  type SourceCurrencyCode,
} from '@/lib/currency-hub';

// SOURCE [29.11.2026]: Базовые резервные курсы относительно 1 EUR на случай офлайна (URL: https://open.er-api.com/v6/latest/EUR)
const FALLBACK_RATES_FROM_EUR: Record<'EUR' | 'TRY' | 'USD' | 'GBP' | 'RUB' | 'CHF', number> = {
  EUR: 1,
  TRY: 40,
  USD: 1.06,
  GBP: 0.83,
  RUB: 105,
  CHF: 0.93,
};

const SOURCE_CURRENCIES: Array<{ code: SourceCurrencyCode; symbol: string }> = [
  { code: 'EUR', symbol: '€' },
  { code: 'USD', symbol: '$' },
  { code: 'GBP', symbol: '£' },
  { code: 'RUB', symbol: '₽' },
  { code: 'CHF', symbol: 'CHF' },
];

interface CurrencyUiCopy {
  convEyebrow: string;
  convTitle: string;
  convSubtitle: string;
  amountLabel: string;
  currencyLabel: string;
  cleanResultLabel: string;
  rateLabel: string;
  liveBadge: string;
  fallbackBadge: string;
  stackTitle: string;
  stackSubtitle: (notesCount: number) => string;
  stackWarnHigh: string;
  stackOk: string;
  dccCompareTitle: string;
  scenarioClean: string;
  scenarioDccOnly: string;
  scenarioAtmPlusDcc: string;
  extraPaidLabel: string;

  cardsEyebrow: string;
  cardsTitle: string;
  cardsSubtitle: string;
  filterAll: string;
  filterRu: string;
  filterIntl: string;
  filterTr: string;

  atmEyebrow: string;
  atmTitle: string;
  atmSubtitle: string;
  colBank: string;
  colForeignFee: string;
  colLocalFee: string;
  colVerdict: string;
  dccScreenTitle: string;
  dccScreenPrompt: string;
  dccBtnTry: string;
  dccBtnHome: string;
  dccScreenExplain: string;

  cashEyebrow: string;
  cashTitle: string;
  cashSubtitle: string;
  dollarCardTitle: string;
  dollarCardBody: string;
  euroCardTitle: string;
  euroCardBody: string;
  spreadRuleTitle: string;
  spreadRuleBody: string;
  venuesTitle: string;

  whereEyebrow: string;
  whereTitle: string;
  whereSubtitle: string;
  phrasesTitle: string;
  phrasesSubtitle: string;

  faqTitle: string;
  crossLinksTitle: string;
  crossLinks: Array<{ href: string; title: string; desc: string }>;
}

const UI_COPY: Record<LocaleCode, CurrencyUiCopy> = {
  ru: {
    convEyebrow: 'ЖИВОЙ КОНВЕРТЕР + СИМУЛЯТОР ПОТЕРЬ DCC / ATM',
    convTitle: 'Сколько лир вы получите и сколько бумажек по 200 ₺ дадут на руки',
    convSubtitle:
      'Введите сумму в евро, долларах, фунтах или рублях: увидите чистый итог, толщину пачки 200-лировых купюр и точную переплату, если нажать неправильную кнопку в банкомате.',
    amountLabel: 'Сумма:',
    currencyLabel: 'Валюта:',
    cleanResultLabel: 'По чистому карточному / биржевому курсу (без DCC):',
    rateLabel: 'Текущий расчётный курс:',
    liveBadge: 'живой курс',
    fallbackBadge: 'базовый курс',
    stackTitle: 'Индикатор пачки купюр 200 ₺',
    stackSubtitle: (n) => `≈ ${n} купюр по 200 ₺ (крупнейшая банкнота Турции)`,
    stackWarnHigh:
      'Огромная пачка (>40 купюр)! Не меняйте всю сумму разом — неудобно носить в кармане, меняйте порциями по 100–150 € или платите картой.',
    stackOk:
      'Компактная пачка для кармана — удобно для рынков (Pazar), долмушей и чаевых.',
    dccCompareTitle: 'Сравнение 3 сценариев на вашей сумме:',
    scenarioClean: 'Оплата картой строго в TRY (или хороший Döviz)',
    scenarioDccOnly: 'Если выбрать списание «в валюте карты» (DCC +10%)',
    scenarioAtmPlusDcc: 'Частный ATM (+7%) + согласие на DCC (+10%)',
    extraPaidLabel: 'переплата впустую:',

    cardsEyebrow: 'КАРТЫ И КОШЕЛЬКИ • СТАТУС НА КОНЕЦ 2026',
    cardsTitle: 'Какие банковские карты работают в Даламане, Фетхие и Каше',
    cardsSubtitle:
      'Выберите свою ситуацию — честный статус по иностранным картам, российским картам («Мир», закрывающемуся Letim, UnionPay) и локальной сети TAM ATM.',
    filterAll: 'Все карты (6)',
    filterRu: 'Для туристов из РФ',
    filterIntl: 'Европа / СНГ / Мир',
    filterTr: 'Карты банков Турции',

    atmEyebrow: 'БАНКОМАТЫ (ATM) И ЭКРАН ЛОВУШКИ DCC',
    atmTitle: 'Где снимать лиры с минимальной комиссией + правило одной кнопки',
    atmSubtitle:
      'Частные коммерческие банки и уличные Euronet списывают 5–14% сверху. Госбанки и почта PTT работают заметно честнее.',
    colBank: 'Банк / сеть ATM',
    colForeignFee: 'Иностранная карта',
    colLocalFee: 'Турецкая карта',
    colVerdict: 'Рекомендация',
    dccScreenTitle: 'Тренажёр экрана банкомата и POS-терминала',
    dccScreenPrompt: 'Do you want to be charged in EUR / USD / Home Currency?',
    dccBtnTry: '✓ Without Conversion / Charge in TRY',
    dccBtnHome: '✕ Accept Guaranteed EUR/USD Rate (-8–14%)',
    dccScreenExplain:
      'Всегда жмите левую/зелёную логику («Без конвертации / Списать в TRY»), даже если экран пугает, что «курс не гарантирован». Гарантия на экране — это и есть наценка 8–14%!',

    cashEyebrow: 'НАЛИЧНЫЕ КУПЮРЫ И ПУНКТЫ ОБМЕНА',
    cashTitle: 'Какие доллары и евро везти и рейтинг 4 мест обмена',
    cashSubtitle:
      'Что важно знать про «синие» $100, купюры 500 €, спред в уличных Döviz и курс в аэропорту DLM.',
    dollarCardTitle: 'Доллары США ($): берите новые «синие» от 2013 г.',
    dollarCardBody:
      'Хотя крупные банки Турции смягчили запрет на старые банкноты до 2009 г., уличные Döviz на курортах по-прежнему нередко бракуют или дисконтируют «белые» 100 $ со штампами и сгибами. Везите чистые новые купюры.',
    euroCardTitle: 'Евро (€): номиналы 20 / 50 / 100 €, НЕ 500 €',
    euroCardBody:
      'Евро принимают охотнее всего — в них же выставляют цены яхты, дайвинг и такси DLM. Но банкноту 500 € в мелких магазинах и обменниках посёлков разменять почти невозможно.',
    spreadRuleTitle: 'Правило проверки табло в Döviz (спред 3–4%)',
    spreadRuleBody:
      'Перед обменом крупной суммы откройте курс на телефоне. Если разница между покупкой (Alış) и продажей (Satış) на табло превышает 3–4% — пройдите 100 метров к соседнему обменнику.',
    venuesTitle: 'Рейтинг 4 мест обмена от лучшего к худшему:',

    whereEyebrow: 'ПРАКТИКА ОПЛАТЫ И РАЗГОВОРНИК',
    whereTitle: '4 места, где нужны наличные лиры (и 1 место, где их НЕ берут)',
    whereSubtitle:
      'Обычно карта работает в 85–90% точек, но для рынков и сельских маршруток обязательно держите мелкие 50–200 ₺.',
    phrasesTitle: '5 фраз на турецком для кассы и обменника',
    phrasesSubtitle: 'Скажите или покажите на экране — помогает избежать DCC и лишних вопросов:',

    faqTitle: 'Частые вопросы про деньги, банкоматы и карты в 2026 году',
    crossLinksTitle: 'Связанные финансовые и практические разделы',
    crossLinks: [
      {
        href: '/articles/travel-budget-and-money-saving-tips',
        title: 'Бюджет поездки и цены 2026',
        desc: 'Смета на день и неделю + как дёшево питаться на рынках.',
      },
      {
        href: '/articles/banking-system-and-opening-an-account',
        title: 'Банковская система Турции и ВНЖ-счета',
        desc: 'Открытие счёта для резидентов, покупателей жилья и лимиты FAST.',
      },
      {
        href: '/markets-crafts',
        title: 'Еженедельные рынки (Pazar)',
        desc: 'Календарь Пн–Вс, куда точно брать мелкие наличные лиры.',
      },
      {
        href: '/articles/transport',
        title: 'Транспорт, MUTTAŞ и MuğlaKart',
        desc: 'Где платить картой, а где в долмуше нужна бумага 50–200 ₺.',
      },
    ],
  },
  en: {
    convEyebrow: 'LIVE FX CONVERTER + DCC & ATM LOSS SIMULATOR',
    convTitle: 'Calculate Clean Lira Value & How Thick Your 200 ₺ Cash Stack Will Be',
    convSubtitle:
      'Enter EUR, USD, GBP, CHF, or RUB to see the mid-market TRY total, how many 200 ₺ banknotes you’ll carry, and exact money lost if you accept Dynamic Currency Conversion.',
    amountLabel: 'Amount:',
    currencyLabel: 'Currency:',
    cleanResultLabel: 'Clean mid-market / zero-FX card result (in TRY):',
    rateLabel: 'Reference FX rate:',
    liveBadge: 'live FX',
    fallbackBadge: 'baseline FX',
    stackTitle: '200 ₺ Banknote Stack Check',
    stackSubtitle: (n) => `≈ ${n} notes of 200 ₺ (Turkey’s largest circulating bill)`,
    stackWarnHigh:
      'Bulky brick (>40 notes)! Don’t swap everything into cash at once—convert €100–150 batches for cash needs and tap cards everywhere else.',
    stackOk: 'Pocket-friendly bundle for Pazars, rural dolmuş buses, and tips.',
    dccCompareTitle: '3 Real-World Scenarios on This Amount:',
    scenarioClean: 'Zero-FX card in TRY (or tight town Döviz)',
    scenarioDccOnly: 'Tapping "Charge in Home Currency" (DCC +10%)',
    scenarioAtmPlusDcc: 'Private ATM fee (+7%) + DCC prompt (+10%)',
    extraPaidLabel: 'hidden markup lost:',

    cardsEyebrow: 'CARD ACCEPTANCE MATRIX • LATE 2026',
    cardsTitle: 'Which Bank Cards & Wallets Work Along the Dalaman Coast',
    cardsSubtitle:
      'Filter by card type—covering global Visa/Mastercard & Apple Pay, Turkish TAM ATM/Troy, and current Russian card status (Mir, Letim shutdown, UnionPay).',
    filterAll: 'All Cards (6)',
    filterRu: 'Issued in Russia',
    filterIntl: 'Europe / UK / Global',
    filterTr: 'Turkish Bank Cards',

    atmEyebrow: 'TURKISH ATMs & AVOIDING THE DCC TRAP',
    atmTitle: 'Lowest-Fee ATMs for Foreign Cards + The Single Button Rule',
    atmSubtitle:
      'Private high-street banks and street Euronet boxes quietly extract 5–14%. State-owned PTTMatik and Halkbank machines remain dramatically fairer.',
    colBank: 'ATM Bank / Network',
    colForeignFee: 'Foreign Card Fee',
    colLocalFee: 'Turkish Card Fee',
    colVerdict: 'Recommendation',
    dccScreenTitle: 'Mock ATM / POS Trap Screen',
    dccScreenPrompt: 'Do you want to be charged in EUR / GBP / USD?',
    dccBtnTry: '✓ Without Conversion / Continue in TRY',
    dccBtnHome: '✕ Guaranteed Rate in Home Currency (-8–14%)',
    dccScreenExplain:
      'ALWAYS tap "Without Conversion / Continue in TRY", even if the ATM warns your rate isn’t locked. That "guaranteed" conversion adds an immediate 8–14% profit margin for the ATM owner.',

    cashEyebrow: 'PACKING NOTES & DÖVİZ BÜROSU RANKING',
    cashTitle: 'What Bills to Bring ($100, €500, £) & Where to Change Them',
    cashSubtitle:
      'Why crisp newer $100 bills matter, why to leave €500 at home, and how licensed Döviz booths compare against airport desks.',
    dollarCardTitle: 'US Dollars: Bring Clean Post-2013 "Blue" $100s',
    dollarCardBody:
      'Even though major Turkish banks eased bans on older pre-2009 bills, coastal Döviz booths still reject or penalize worn, ink-stamped, or older "white" $100 notes. Bring crisp blue-stripe bills.',
    euroCardTitle: 'Euros & Pounds: Pack €20/50/100 Notes (No €500s)',
    euroCardBody:
      'Euros are accepted coast-wide and used directly for boats, diving & DLM cabs. Avoid €500 notes—local shops cannot make change. GBP changes smoothly around Fethiye & Marmaris.',
    spreadRuleTitle: 'The 3–4% Window Spread Check at Döviz',
    spreadRuleBody:
      'Glance at live mid-market EUR/TRY on your phone before handing over cash. If a booth’s buy/sell gap sits wider than 3–4%, walk 100 m to the next licensed Döviz board.',
    venuesTitle: '4 Exchange Venues Ranked Best to Worst:',

    whereEyebrow: 'REAL-WORLD CASH vs CARD SPOTS',
    whereTitle: '4 Times You Need Paper Lira (And 1 Spot Where Cash Fails)',
    whereSubtitle:
      'Cards handle 85–90% of resort spending, yet small 50–200 ₺ bills are essential on market day and coastal minibuses.',
    phrasesTitle: '5 Quick Turkish Phrases for ATMs, Cashiers & Exchange Desks',
    phrasesSubtitle: 'Say aloud or point on screen to protect your exchange rate:',

    faqTitle: 'Money, Cards & ATM Questions Answered (2026)',
    crossLinksTitle: 'Related Planning Guides',
    crossLinks: [
      {
        href: '/articles/travel-budget-and-money-saving-tips',
        title: '2026 Travel Budget & Market Food',
        desc: 'Interactive trip estimator and eating cheaply at Pazars.',
      },
      {
        href: '/articles/banking-system-and-opening-an-account',
        title: 'Turkish Banking & Local Accounts',
        desc: 'Opening accounts as an expat, Tax ID & FAST transfer limits.',
      },
      {
        href: '/markets-crafts',
        title: 'Weekly Farmers’ Markets (Pazar)',
        desc: 'Mon–Sun coastal calendar where small TRY cash goes furthest.',
      },
      {
        href: '/articles/transport',
        title: 'Transport, MUTTAŞ & MuğlaKart',
        desc: 'Contactless buses vs cash-only rural dolmuş vans.',
      },
    ],
  },
  de: {
    convEyebrow: 'LIVE-WÄHRUNGSRECHNER + DCC- & ATM-SIMULATOR',
    convTitle: 'Lira-Wert berechnen & prüfen, wie dick das 200-₺-Scheinbündel wird',
    convSubtitle:
      'Betrag in EUR, USD, GBP, CHF oder RUB eingeben: Sehen Sie den echten Kurs, die Anzahl der 200-₺-Noten und den Verlust durch DCC oder teure Automaten.',
    amountLabel: 'Betrag:',
    currencyLabel: 'Währung:',
    cleanResultLabel: 'Sauberer Karten- / Devisenkurs (in TRY):',
    rateLabel: 'Aktueller Kurs:',
    liveBadge: 'Live-Kurs',
    fallbackBadge: 'Basiskurs',
    stackTitle: '200-₺-Bündel-Check',
    stackSubtitle: (n) => `≈ ${n} Geldscheine à 200 ₺ (größte türkische Banknote)`,
    stackWarnHigh:
      'Dicker Stapel (>40 Scheine)! Nicht alles auf einmal wechseln — lieber 100–150 € für Märkte tauschen und den Rest kontaktlos zahlen.',
    stackOk: 'Handliches Bündel für Wochenmärkte (Pazar), Dolmuş und Trinkgeld.',
    dccCompareTitle: '3 Praxis-Szenarien für Ihren Betrag:',
    scenarioClean: 'Kartenzahlung strikt in TRY (oder faires Döviz)',
    scenarioDccOnly: 'Bei Klick auf „Sofort in EUR/CHF belasten“ (DCC +10 %)',
    scenarioAtmPlusDcc: 'Privat-ATM (+7 %) + DCC-Umrechnung (+10 %)',
    extraPaidLabel: 'unnötiger Verlust:',

    cardsEyebrow: 'KARTEN-MATRIX • STAND ENDE 2026',
    cardsTitle: 'Welche Karten rund um Dalaman, Fethiye & Kaş funktionieren',
    cardsSubtitle:
      'Überblick zu Visa/Mastercard, Apple Pay, deutscher Girocard/V-Pay, türkischem TAM ATM und dem aktuellen Status russischer Karten.',
    filterAll: 'Alle (6)',
    filterRu: 'Russische Karten',
    filterIntl: 'DACH / EU / Global',
    filterTr: 'Türkische Bankkarten',

    atmEyebrow: 'GELDAUTOMATEN (ATM) & DIE DCC-FALLE',
    atmTitle: 'Wo Sie am günstigsten abheben + Die wichtigste Display-Regel',
    atmSubtitle:
      'Private Banken und Euronet-Boxen verlangen bis zu 14 % Aufschlag. Gelbe PTT-Automaten und Halkbank sind meist gebührenfrei.',
    colBank: 'Bank / Automatennetz',
    colForeignFee: 'Auslandskarten-Gebühr',
    colLocalFee: 'Türkische Karte',
    colVerdict: 'Bewertung',
    dccScreenTitle: 'Typischer Fallen-Bildschirm am Geldautomaten / POS',
    dccScreenPrompt: 'Möchten Sie direkt in EUR / CHF abrechnen?',
    dccBtnTry: '✓ Ohne Umrechnung / In TRY belasten',
    dccBtnHome: '✕ Garantierter EUR/CHF-Kurs (-8–14 %)',
    dccScreenExplain:
      'Drücken Sie IMMER „Ohne Umrechnung / In TRY belasten“, auch wenn der Bildschirm vor schwankenden Kursen warnt. Genau diese „Garantie“ kostet 8–14 % Aufpreis!',

    cashEyebrow: 'SCHEINE EINPACKEN & DÖVİZ-RANKING',
    cashTitle: 'Welche Banknoten mitnehmen (€/$/CHF) & die 4 Wechselorte',
    cashSubtitle:
      'Warum 500-€-Noten und ältere Dollarscheine Probleme machen und wie lizensierte Döviz-Stuben arbeiten.',
    dollarCardTitle: 'US-Dollar: Möglichst neue „blaue“ 100-$-Scheine ab 2013',
    dollarCardBody:
      'Auch wenn Großbanken ältere Noten wieder annehmen, lehnen Küsten-Wechselstuben abgenutzte oder ältere „weiße“ 100-$-Scheine weiterhin oft ab.',
    euroCardTitle: 'Euro & Franken: 20 / 50 / 100 €, KEINE 500-€-Scheine',
    euroCardBody:
      'Euros werden überall getauscht und für Bootstouren, Tauchen oder DLM-Taxis direkt akzeptiert. 500-€-Noten will vor Ort kaum jemand wechseln.',
    spreadRuleTitle: 'Die 3–4 %-Regel vor dem Döviz-Schalter',
    spreadRuleBody:
      'Kurz den Referenzkurs auf dem Handy prüfen: Liegt die Spanne zwischen An- und Verkauf über 3–4 %, einfach zur nächsten Wechselstube gehen.',
    venuesTitle: 'Die 4 Wechselmöglichkeiten von Platz 1 bis 4:',

    whereEyebrow: 'BARGELD VS. KARTE IM ALLTAG',
    whereTitle: '4 Orte für Papier-Lira (und 1 Stelle ganz ohne Bargeld)',
    whereSubtitle:
      'Für rund 85 % der Urlaubskosten reicht die Karte, für Märkte und Dolmuşse brauchen Sie kleine 50–200-₺-Scheine.',
    phrasesTitle: '5 hilfreiche Sätze für Kasse & Wechselstube',
    phrasesSubtitle: 'Einfach vorzeigen — schützt vor falscher Währungsumrechnung:',

    faqTitle: 'Häufige Fragen zu Währung, Karten & Geldautomaten (2026)',
    crossLinksTitle: 'Weiterführende Finanz- & Praxis-Guides',
    crossLinks: [
      {
        href: '/articles/travel-budget-and-money-saving-tips',
        title: 'Reisebudget & Preise 2026',
        desc: 'Tagesbudget-Rechner & günstig essen auf Wochenmärkten.',
      },
      {
        href: '/articles/banking-system-and-opening-an-account',
        title: 'Türkisches Bankensystem & Kontoeröffnung',
        desc: 'Konto für Residenten & Immobilienkäufer, Steuernummer.',
      },
      {
        href: '/markets-crafts',
        title: 'Wochenmärkte (Pazar) Mo–So',
        desc: 'Wo Sie Ihr Bargeld am besten in Obst, Käse & Handwerk anlegen.',
      },
      {
        href: '/articles/transport',
        title: 'Nahverkehr, MUTTAŞ & MuğlaKart',
        desc: 'Kontaktlose Linien vs. reine Bar-Dolmuşse.',
      },
    ],
  },
  tr: {
    convEyebrow: 'CANLI KUR ÇEVİRİCİ + DCC & BANKNOT DESTESİ TESTİ',
    convTitle: 'TL Karşılığını, 200 ₺ Banknot Sayısını ve Kur Farkını Hesaplayın',
    convSubtitle:
      'Euro, Dolar, Sterlin veya Ruble tutarını girin: net TL tutarını, elinize geçecek 200 ₺ banknot sayısını ve yabancı kartlarda DCC seçilirse kaybedilen farkı görün.',
    amountLabel: 'Tutar:',
    currencyLabel: 'Para birimi:',
    cleanResultLabel: 'Temiz piyasa / kart kuru karşılığı (TRY):',
    rateLabel: 'Referans kur:',
    liveBadge: 'canlı kur',
    fallbackBadge: 'baz kur',
    stackTitle: '200 ₺ Banknot Kalınlığı Kontrolü',
    stackSubtitle: (n) => `≈ ${n} adet 200 ₺ banknot (en büyük kâğıt para)`,
    stackWarnHigh:
      'Çok kalın deste (>40 banknot)! Tüm tutarı tek seferde bozdurmak yerine günlük alışverişlerde kart veya QR kullanın.',
    stackOk: 'Semt pazarları ve ilçe dolmuşları için ideal cep destesi.',
    dccCompareTitle: 'Aynı Tutarda 3 Farklı Senaryo:',
    scenarioClean: 'Daima TL ile ödeme / yetkili Döviz Bürosu',
    scenarioDccOnly: 'Yabancı kartta «Kendi dövizimde çek» seçilirse (DCC +%10)',
    scenarioAtmPlusDcc: 'Özel ATM (+%7) + DCC kur dönüşümü (+%10)',
    extraPaidLabel: 'gereksiz kur kaybı:',

    cardsEyebrow: 'KARTLAR VE DİJİTAL CÜZDANLAR • 2026 DURUMU',
    cardsTitle: 'Yurt İçi Kartlar, TAM ATM Ağı ve Yabancı Ziyaretçi Kartları',
    cardsSubtitle:
      'Türkiye’de Troy/TAM ATM ağı ile gurbetçi ve yabancı turistlerin kullandığı kartların (Visa/MC, Girocard, Mir, Letim kapanışı) güncel özeti.',
    filterAll: 'Tümü (6)',
    filterRu: 'Rusya Kartları',
    filterIntl: 'Avrupa / Gurbetçi / Dünya',
    filterTr: 'Türkiye Banka Kartları',

    atmEyebrow: 'ATM AĞLARI (TAM / PTT) VE DCC UYARISI',
    atmTitle: 'En Avantajlı ATM’ler ve Yabancı Kartta Kur Koruma Kuralı',
    atmSubtitle:
      'Yurt içi kamu kartları için TAM ATM tamamen ücretsizdir; yabancı kartlı misafirler ve gurbetçiler için PTTMatik ve Halkbank en düşük komisyonu sunar.',
    colBank: 'Banka / ATM Ağı',
    colForeignFee: 'Yabancı Kart Ücreti',
    colLocalFee: 'Yurt İçi Kart',
    colVerdict: 'Tavsiye',
    dccScreenTitle: 'Yabancı Kartlarda ATM / POS DCC Uyarı Ekranı',
    dccScreenPrompt: 'Kendi para biriminizle (EUR / USD) ödemek ister misiniz?',
    dccBtnTry: '✓ Dönüşüm Olmadan / TRY Olarak Devam Et',
    dccBtnHome: '✕ Sabit EUR/USD Kurunu Kabul Et (-%8–14)',
    dccScreenExplain:
      'Yurtdışından gelen misafirleriniz veya yabancı banka kartınız için daima TRY seçeneğine basın; sabit kur önerisi %8–14 gizli fark ekler.',

    cashEyebrow: 'NAKİT BANKNOT VE DÖVİZ BÜROLARI',
    cashTitle: 'Hangi Banknotlar Tercih Edilmeli ve En İyi Bozum Noktaları',
    cashSubtitle:
      'Yeni seri 100 $, 500 € kısıtı, çarşı döviz büroları ile DLM havalimanı makası arasındaki fark.',
    dollarCardTitle: 'ABD Doları: Temiz, yeni seri «mavi» 100 $ tercih edin',
    dollarCardBody:
      'Bankalar eski serileri tekrar kabul etmeye başlasa da tatil beldelerindeki bazı döviz büroları yıpranmış veya damgalı eski 100 $ banknotları almamaktadır.',
    euroCardTitle: 'Euro: 20 / 50 / 100 € idealdir (500 € bozdurmak zordur)',
    euroCardBody:
      'Dalış, tekne turu ve havalimanı kooperatif taksilerinde Euro fiyatları doğrudan kullanılır; günlük çarşı harcamalarında 500 € yerine küçük kupürler taşıyın.',
    spreadRuleTitle: 'Döviz Bürosunda %3–4 Makas Kontrolü',
    spreadRuleBody:
      'Büyük tutar bozdurmadan önce alış-satış tabelasına bakın; makas %3–4’ten açıksa yüz metre ilerideki ikinci döviz bürosunu kontrol edin.',
    venuesTitle: '4 Bozum Noktası (En İyiden En Zayıfa):',

    whereEyebrow: 'GÜNLÜK PRATİK VE KALIP İFADELER',
    whereTitle: 'Nakit TL Gereken 4 Durum (Ve Nakit Geçmeyen 1 Nokta)',
    whereSubtitle:
      'Ödemelerin %85’i kart ve QR ile çözülse de pazarlar ve bazı dolmuşlar için cüzdanda 50–200 ₺ bulundurmak şarttır.',
    phrasesTitle: 'Kasa ve Döviz Büroları İçin 5 Pratik İfade',
    phrasesSubtitle: 'Yabancı misafirlerinizin kur kaybı yaşamaması için gösterebileceği cümleler:',

    faqTitle: 'Döviz, Kartlar ve ATM’ler Hakkında Sık Sorulan Sorular',
    crossLinksTitle: 'İlgili Planlama ve Ekonomi Rehberleri',
    crossLinks: [
      {
        href: '/articles/travel-budget-and-money-saving-tips',
        title: '2026 Tatil Bütçesi & Fiyatlar',
        desc: 'Günlük harcama hesaplayıcı ve semt pazarlarında ekonomik yemek.',
      },
      {
        href: '/articles/banking-system-and-opening-an-account',
        title: 'Bankacılık Sistemi & FAST Limitleri',
        desc: 'Yabancılar için hesap açılışı, Vergi No ve yüksek tutarlı transferler.',
      },
      {
        href: '/markets-crafts',
        title: 'Halk Pazarları Takvimi (Pzt–Paz)',
        desc: 'Nakit TL’nin en bereketli harcandığı üretici pazarları.',
      },
      {
        href: '/articles/transport',
        title: 'Bölge Ulaşımı & MuğlaKart',
        desc: 'Kartlı ve nakitli dolmuş/otobüs hatları.',
      },
    ],
  },
};

export default function CurrencyClient({ locale: rawLocale }: { locale: string }) {
  const locale = resolveCurrencyLocale(rawLocale);
  const t = UI_COPY[locale];

  // Converter State
  const [amountInput, setAmountInput] = useState<string>('300');
  const [sourceCurrency, setSourceCurrency] = useState<SourceCurrencyCode>('EUR');
  const [ratesFromEur, setRatesFromEur] = useState(FALLBACK_RATES_FROM_EUR);
  const [isLiveRates, setIsLiveRates] = useState<boolean>(false);

  // Cards Filter
  const [cardAudience, setCardAudience] = useState<CardAudience>('all');

  // FAQ Accordion
  const [openFaqId, setOpenFaqId] = useState<string>(
    CURRENCY_FAQS[0]?.id || 'faq-200-stack'
  );

  useEffect(() => {
    let cancelled = false;
    fetch('https://open.er-api.com/v6/latest/EUR')
      .then((res) => res.json())
      .then((json) => {
        if (cancelled) return;
        const r = json?.rates;
        if (
          r &&
          typeof r.TRY === 'number' &&
          typeof r.USD === 'number' &&
          typeof r.GBP === 'number' &&
          typeof r.RUB === 'number' &&
          typeof r.CHF === 'number'
        ) {
          setRatesFromEur({
            EUR: 1,
            TRY: r.TRY,
            USD: r.USD,
            GBP: r.GBP,
            RUB: r.RUB,
            CHF: r.CHF,
          });
          setIsLiveRates(true);
        }
      })
      .catch(() => {
        // Keep safe baseline FX rates
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const numericAmount = useMemo(() => {
    const parsed = parseFloat(amountInput.replace(',', '.'));
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }, [amountInput]);

  const conversion = useMemo(() => {
    const unitToTry = ratesFromEur.TRY / ratesFromEur[sourceCurrency];
    const cleanTry = Math.round(numericAmount * unitToTry);
    const notes200Count = Math.ceil(cleanTry / 200);
    // DCC (+10% margin) and Private ATM (+7%) + DCC (+10%) comparison
    const dccCostInSource = numericAmount * 1.1;
    const atmPlusDccCostInSource = numericAmount * 1.17;
    const dccLossTry = Math.round(cleanTry * 0.1);
    const atmPlusDccLossTry = Math.round(cleanTry * 0.17);

    return {
      unitToTry,
      cleanTry,
      notes200Count,
      dccCostInSource,
      atmPlusDccCostInSource,
      dccLossTry,
      atmPlusDccLossTry,
    };
  }, [numericAmount, sourceCurrency, ratesFromEur]);

  const filteredCards = useMemo(() => {
    if (cardAudience === 'all') return PAYMENT_CARDS_2026;
    return PAYMENT_CARDS_2026.filter((c) => c.audience === cardAudience);
  }, [cardAudience]);

  const formatNum = (val: number, decimals = 0) =>
    val.toLocaleString(locale === 'ru' ? 'ru-RU' : locale === 'de' ? 'de-DE' : 'en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

  const activeSymbol =
    SOURCE_CURRENCIES.find((c) => c.code === sourceCurrency)?.symbol || sourceCurrency;

  const getStatusBadge = (status: CardStatus) => {
    if (status === 'works') {
      return {
        icon: FaCheckCircle,
        classes: 'bg-emerald-50 border-emerald-200 text-emerald-800',
        cardBorder: 'border-emerald-200/80',
      };
    }
    if (status === 'limited') {
      return {
        icon: FaExclamationTriangle,
        classes: 'bg-amber-50 border-amber-300 text-amber-900',
        cardBorder: 'border-amber-200/80',
      };
    }
    return {
      icon: FaBan,
      classes: 'bg-rose-50 border-rose-200 text-rose-900',
      cardBorder: 'border-rose-200/80',
    };
  };

  return (
    <div className="space-y-12 md:space-y-16">
      {/* ===================================================================== */}
      {/* 1. LIVE FX CONVERTER + 200 TRY STACK + DCC SIMULATOR                  */}
      {/* ===================================================================== */}
      <section
        id="converter-dcc"
        className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6"
      >
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 block">
            {t.convEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <FaCalculator className="text-cyan-600 flex-shrink-0" size={24} />
            <span>{t.convTitle}</span>
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.convSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Inputs & Stack Meter */}
          <div className="xl:col-span-6 space-y-5">
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="currency-amount-input"
                    className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block"
                  >
                    {t.amountLabel}
                  </label>
                  <input
                    id="currency-amount-input"
                    type="number"
                    min={1}
                    max={1000000}
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base font-extrabold text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
                    {t.currencyLabel}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {SOURCE_CURRENCIES.map((cur) => {
                      const active = sourceCurrency === cur.code;
                      return (
                        <button
                          key={cur.code}
                          type="button"
                          onClick={() => setSourceCurrency(cur.code)}
                          className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                            active
                              ? 'bg-cyan-600 text-white border-cyan-600'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {cur.code}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Presets */}
              <div className="flex flex-wrap gap-2">
                {[50, 100, 300, 500, 1000, 10000].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmountInput(String(preset))}
                    className="px-3 py-1 rounded-full bg-white hover:bg-cyan-50 border border-slate-200 text-xs font-bold text-slate-700 transition-colors"
                  >
                    {formatNum(preset)} {activeSymbol}
                  </button>
                ))}
              </div>
            </div>

            {/* 200 TRY Banknote Stack Check */}
            <div
              className={`rounded-2xl border p-5 space-y-2 ${
                conversion.notes200Count > 40
                  ? 'border-amber-300 bg-amber-50/70'
                  : 'border-emerald-200 bg-emerald-50/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  <FaMoneyBillWave
                    size={16}
                    className={
                      conversion.notes200Count > 40 ? 'text-amber-600' : 'text-emerald-600'
                    }
                  />
                  <span>{t.stackTitle}</span>
                </h3>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-600 text-white text-xs font-extrabold">
                  ~{formatNum(conversion.notes200Count)} × 200 ₺
                </span>
              </div>
              <div className="text-xs font-bold text-slate-800">
                {t.stackSubtitle(conversion.notes200Count)}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                {conversion.notes200Count > 40 ? t.stackWarnHigh : t.stackOk}
              </p>
            </div>
          </div>

          {/* Live TRY Output + DCC Loss Comparison */}
          <div className="xl:col-span-6 rounded-3xl bg-gradient-to-br from-sky-50 via-white to-cyan-50 border border-sky-200/80 text-slate-900 p-6 md:p-7 space-y-5 shadow-sm">
            <div className="space-y-1 border-b border-sky-200/80 pb-4">
              <div className="text-xs font-bold uppercase tracking-wider text-cyan-700">
                {t.cleanResultLabel}
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                {formatNum(conversion.cleanTry)} ₺
              </div>
              <div className="text-xs text-slate-600">
                {t.rateLabel} 1 {sourceCurrency} ≈ {conversion.unitToTry.toFixed(2)} ₺ (
                {isLiveRates ? t.liveBadge : t.fallbackBadge})
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                {t.dccCompareTitle}
              </div>

              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 flex items-center justify-between gap-3 text-xs">
                <span className="font-bold text-emerald-900">{t.scenarioClean}</span>
                <span className="font-extrabold text-emerald-800 whitespace-nowrap">
                  {formatNum(numericAmount, 0)} {activeSymbol}
                </span>
              </div>

              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <div className="font-bold text-amber-900">{t.scenarioDccOnly}</div>
                  <div className="text-[11px] text-amber-800">
                    {t.extraPaidLabel} +{formatNum(conversion.dccLossTry)} ₺ (~
                    {formatNum(numericAmount * 0.1, 1)} {activeSymbol})
                  </div>
                </div>
                <span className="font-extrabold text-amber-900 whitespace-nowrap">
                  ≈ {formatNum(conversion.dccCostInSource, 1)} {activeSymbol}
                </span>
              </div>

              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <div className="font-bold text-rose-900">{t.scenarioAtmPlusDcc}</div>
                  <div className="text-[11px] text-rose-800">
                    {t.extraPaidLabel} +{formatNum(conversion.atmPlusDccLossTry)} ₺ (~
                    {formatNum(numericAmount * 0.17, 1)} {activeSymbol})
                  </div>
                </div>
                <span className="font-extrabold text-rose-900 whitespace-nowrap">
                  ≈ {formatNum(conversion.atmPlusDccCostInSource, 1)} {activeSymbol}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. PAYMENT CARDS MATRIX 2026                                          */}
      {/* ===================================================================== */}
      <section id="cards-matrix" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 block">
              {t.cardsEyebrow}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
              <FaCreditCard className="text-emerald-600 flex-shrink-0" size={22} />
              <span>{t.cardsTitle}</span>
            </h2>
            <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.cardsSubtitle}</p>
          </div>

          <div className="flex flex-wrap gap-2 flex-shrink-0">
            {(
              [
                { id: 'all', label: t.filterAll },
                { id: 'ru', label: t.filterRu },
                { id: 'eu_intl', label: t.filterIntl },
                { id: 'tr', label: t.filterTr },
              ] as const
            ).map((tab) => {
              const active = cardAudience === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCardAudience(tab.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                    active
                      ? 'bg-cyan-600 text-white border-cyan-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredCards.map((card) => {
            const st = getStatusBadge(card.status);
            const Icon = st.icon;
            return (
              <article
                key={card.id}
                className={`bg-white rounded-3xl p-6 border ${st.cardBorder} shadow-sm flex flex-col justify-between gap-4`}
              >
                <div className="space-y-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-extrabold ${st.classes}`}
                  >
                    <Icon size={11} />
                    <span>{card.statusLabel[locale]}</span>
                  </span>
                  <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                    {card.title[locale]}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{card.summary[locale]}</p>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 text-xs font-medium text-slate-800 leading-relaxed">
                  💡 {card.tip[locale]}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. ATM NETWORK GUIDE & DCC SCREEN TRAINER                             */}
      {/* ===================================================================== */}
      <section
        id="atm-guide"
        className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6"
      >
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-700 block">
            {t.atmEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <FaUniversity className="text-amber-600 flex-shrink-0" size={22} />
            <span>{t.atmTitle}</span>
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.atmSubtitle}</p>
        </div>

        {/* Visual DCC Mock Screen */}
        <div className="rounded-3xl bg-gradient-to-r from-sky-50 via-white to-cyan-50 text-slate-900 p-6 border border-sky-200/80 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-sm">
          <div className="lg:col-span-5 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-[10px] font-extrabold uppercase">
              <FaShieldAlt size={10} />
              <span>DCC ANTI-SCAM</span>
            </span>
            <h3 className="text-lg font-extrabold text-slate-900">{t.dccScreenTitle}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{t.dccScreenExplain}</p>
          </div>

          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-xs">
            <div className="text-xs font-mono text-cyan-800 bg-sky-50 rounded-xl px-3.5 py-2 border border-sky-200">
              ATM / POS: &ldquo;{t.dccScreenPrompt}&rdquo;
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-emerald-600 text-white px-4 py-3 text-xs font-extrabold flex items-center gap-2 shadow-sm">
                <FaCheckCircle size={14} className="flex-shrink-0" />
                <span>{t.dccBtnTry}</span>
              </div>
              <div className="rounded-xl bg-rose-50 border border-rose-300 text-rose-800 px-4 py-3 text-xs font-bold flex items-center gap-2">
                <FaTimesCircle size={14} className="flex-shrink-0 text-rose-600" />
                <span>{t.dccBtnHome}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 5 ATM Network Rows */}
        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-sky-50 text-slate-800 border-b border-slate-200">
                <th className="py-3 px-4 font-bold">{t.colBank}</th>
                <th className="py-3 px-4 font-bold whitespace-nowrap">{t.colForeignFee}</th>
                <th className="py-3 px-4 font-bold whitespace-nowrap">{t.colLocalFee}</th>
                <th className="py-3 px-4 font-bold">{t.colVerdict}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ATM_NETWORKS_2026.map((atm) => {
                const feeBadge =
                  atm.tier === 'recommended'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                    : atm.tier === 'caution'
                    ? 'bg-amber-50 text-amber-900 border-amber-200'
                    : 'bg-rose-50 text-rose-900 border-rose-200';
                return (
                  <tr key={atm.id} className="hover:bg-slate-50/80">
                    <td className="py-3.5 px-4 font-extrabold text-slate-900 whitespace-nowrap">
                      {atm.bankNames}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-xs font-extrabold border ${feeBadge}`}
                      >
                        {atm.foreignCardFee[locale]}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-700 whitespace-nowrap">
                      {atm.localCardFee[locale]}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 leading-relaxed">
                      {atm.verdict[locale]}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. WHICH CASH TO BRING & EXCHANGE VENUES RANKING                      */}
      {/* ===================================================================== */}
      <section id="cash-doviz" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-700 block">
            {t.cashEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.cashTitle}
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.cashSubtitle}</p>
        </div>

        {/* 3 Banknote Practical Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-3xl border border-sky-200 bg-sky-50/50 p-6 space-y-2">
            <h3 className="text-base font-extrabold text-sky-950">{t.dollarCardTitle}</h3>
            <p className="text-xs text-sky-900 leading-relaxed">{t.dollarCardBody}</p>
          </div>
          <div className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-6 space-y-2">
            <h3 className="text-base font-extrabold text-emerald-950">{t.euroCardTitle}</h3>
            <p className="text-xs text-emerald-900 leading-relaxed">{t.euroCardBody}</p>
          </div>
          <div className="rounded-3xl border border-amber-200 bg-amber-50/60 p-6 space-y-2">
            <h3 className="text-base font-extrabold text-amber-950">{t.spreadRuleTitle}</h3>
            <p className="text-xs text-amber-900 leading-relaxed">{t.spreadRuleBody}</p>
          </div>
        </div>

        {/* 4 Exchange Venues Ranked */}
        <div className="space-y-4">
          <h3 className="text-lg font-extrabold text-slate-900">{t.venuesTitle}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EXCHANGE_VENUES_2026.map((venue) => {
              const toneClass =
                venue.tone === 'best'
                  ? 'border-emerald-300 bg-emerald-50/35'
                  : venue.tone === 'ok'
                  ? 'border-slate-200 bg-white'
                  : venue.tone === 'poor'
                  ? 'border-amber-200 bg-amber-50/30'
                  : 'border-rose-200 bg-rose-50/35';
              const badgeClass =
                venue.tone === 'best'
                  ? 'bg-emerald-700 text-white'
                  : venue.tone === 'ok'
                  ? 'bg-cyan-600 text-white'
                  : venue.tone === 'poor'
                  ? 'bg-amber-600 text-white'
                  : 'bg-rose-700 text-white';

              return (
                <div key={venue.id} className={`rounded-2xl border p-5 space-y-2.5 ${toneClass}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${badgeClass}`}>
                      {venue.rankBadge[locale]}
                    </span>
                    <span className="text-xs font-extrabold text-slate-700">
                      {venue.spreadNote[locale]}
                    </span>
                  </div>
                  <h4 className="text-sm font-extrabold text-slate-900">{venue.title[locale]}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {venue.description[locale]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. WHERE PAPER LIRA IS NEEDED + 5 PHRASES                             */}
      {/* ===================================================================== */}
      <section id="where-cash" className="scroll-mt-24 space-y-8">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 block">
            {t.whereEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.whereTitle}
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.whereSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CASH_REQUIRED_SPOTS.map((spot) => {
            const isCardOnly = spot.kind === 'card_only';
            return (
              <div
                key={spot.id}
                className={`rounded-2xl border p-5 space-y-2 ${
                  isCardOnly
                    ? 'border-amber-300 bg-amber-50/75 lg:col-span-2'
                    : 'border-slate-200 bg-white shadow-sm'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900">
                  {isCardOnly ? (
                    <FaCreditCard className="text-amber-700 flex-shrink-0" size={14} />
                  ) : (
                    <FaMoneyBillWave className="text-emerald-600 flex-shrink-0" size={14} />
                  )}
                  <span>{spot.title[locale]}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{spot.detail[locale]}</p>
              </div>
            );
          })}
        </div>

        {/* 5 Financial Turkish Phrases */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-4">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <FaCommentDots className="text-cyan-700" size={16} />
              <span>{t.phrasesTitle}</span>
            </h3>
            <p className="text-xs text-slate-600 mt-1">{t.phrasesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {MONEY_PHRASES.map((phr) => (
              <div
                key={phr.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-1.5"
              >
                <div className="text-sm font-extrabold text-cyan-800">{phr.turkish}</div>
                <div className="text-[11px] font-bold text-slate-500">[{phr.pronunciation}]</div>
                <p className="text-xs text-slate-700 leading-relaxed">{phr.meaning[locale]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. FAQ ACCORDION & CROSS LINKS                                        */}
      {/* ===================================================================== */}
      <section id="currency-faq" className="scroll-mt-24 space-y-6">
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-4">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">{t.faqTitle}</h2>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
            {CURRENCY_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors"
                  >
                    <span className="text-sm font-extrabold text-slate-900">
                      {faq.question[locale]}
                    </span>
                    <FaChevronDown
                      size={13}
                      className={`text-slate-400 flex-shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-cyan-700' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-slate-50/40">
                      {faq.answer[locale]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Related Guides */}
        <div className="space-y-3">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-600 flex items-center gap-2">
            <FaCoins size={13} className="text-cyan-700" />
            <span>{t.crossLinksTitle}</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {t.crossLinks.map((lnk) => (
              <Link
                key={lnk.href}
                href={`/${locale}${lnk.href}`}
                className="bg-white rounded-2xl border border-slate-200 p-4 hover:border-cyan-400 hover:shadow-sm transition-all flex flex-col justify-between gap-2"
              >
                <div className="space-y-1">
                  <div className="text-sm font-extrabold text-slate-900">{lnk.title}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{lnk.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-cyan-700">
                  <span>→</span>
                  <FaArrowRight size={10} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
