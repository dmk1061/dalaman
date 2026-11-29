"use client";

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  FaArrowRight,
  FaCheckCircle,
  FaChevronDown,
  FaClock,
  FaCommentDots,
  FaExclamationTriangle,
  FaExternalLinkAlt,
  FaMobileAlt,
  FaPassport,
  FaShieldAlt,
  FaSignal,
  FaSimCard,
  FaWifi,
} from 'react-icons/fa';
import {
  CARRIER_COMPARISON_2026,
  CONNECTIVITY_FAQS,
  IMEI_TAX_2026_EUR_APPROX,
  IMEI_TAX_2026_TRY,
  LOCAL_HOTSPOT_PHONE_TRY,
  PRE_FLIGHT_STEPS,
  TELECOM_PHRASES,
  WIFI_AND_REMOTE_SPOTS,
  resolveConnectivityLocale,
  type DeviceSetupId,
  type LocaleCode,
  type NeedTypeId,
  type StayDurationId,
} from '@/lib/connectivity-hub';
import { AFFILIATE_LINK_REL, getAiraloTurkeyUrl } from '@/lib/affiliates';

interface ConnectivityUiCopy {
  wizEyebrow: string;
  wizTitle: string;
  wizSubtitle: string;
  qDuration: string;
  durOptions: Array<{ id: StayDurationId; label: string }>;
  qNeed: string;
  needOptions: Array<{ id: NeedTypeId; label: string }>;
  qDevice: string;
  devOptions: Array<{ id: DeviceSetupId; label: string }>;
  recBadge: string;
  recBudgetPrefix: string;
  btnAiralo: string;
  btnSeeCarriers: string;

  btkEyebrow: string;
  btkTitle: string;
  btkSubtitle: string;
  btkCriticalTitle: string;
  btkCriticalDesc: string;

  carEyebrow: string;
  carTitle: string;
  carSubtitle: string;
  colOperator: string;
  colCityPrice: string;
  colMountains: string;
  colCoverage: string;
  colVerdict: string;
  passportTipTitle: string;
  passportTipDesc: string;

  imeiEyebrow: string;
  imeiTitle: string;
  imeiSubtitle: string;
  imeiSlotsLabel: string;
  slot1Label: string;
  slot2Label: string;
  imeiDaysLabel: string;
  imeiLimitNote: (maxDays: number) => string;
  imeiOkTitle: string;
  imeiOkDesc: string;
  imeiSwapTitle: string;
  imeiSwapDesc: string;
  imeiBlockedTitle: string;
  imeiBlockedDesc: string;
  imeiEsimNote: string;

  wifiEyebrow: string;
  wifiTitle: string;
  wifiSubtitle: string;
  phrasesTitle: string;
  phrasesSubtitle: string;

  faqTitle: string;
  crossTitle: string;
  crossLinks: Array<{ href: string; title: string; desc: string }>;
}

const UI_COPY: Record<LocaleCode, ConnectivityUiCopy> = {
  ru: {
    wizEyebrow: 'ПОДБОРЩИК СВЯЗИ ПОД ВАШУ ПОЕЗДКУ • 2026',
    wizTitle: 'Какую SIM или eSIM выбрать именно вам (и не переплатить)',
    wizSubtitle:
      'Отметьте длительность отпуска, задачи (только карты/такси, местный +90 номер или горные походы) и готовность телефона — получите оптимальную схему.',
    qDuration: '1. На сколько дней вы едете?',
    durOptions: [
      { id: 'short', label: 'До 14 дней (обычный отпуск)' },
      { id: 'month', label: '15–28 дней (месяц на море)' },
      { id: 'quarter', label: '1–4 месяца (зимовка / сезон)' },
      { id: 'long', label: '4–8+ месяцев' },
    ],
    qNeed: '2. Для чего нужен интернет?',
    needOptions: [
      { id: 'data_only', label: 'Мессенджеры, карты, такси' },
      { id: 'local_calls', label: 'Нужен турецкий номер +90' },
      { id: 'mountains_zoom', label: 'Горы, бухты Датчи и Zoom' },
    ],
    qDevice: '3. Что с телефоном и оплатой?',
    devOptions: [
      { id: 'esim_ready', label: 'Есть eSIM и карта для онлайн-оплаты' },
      { id: 'cash_physical', label: 'Без eSIM или только наличные EUR/TRY' },
    ],
    recBadge: 'Оптимальный выбор под ваши ответы',
    recBudgetPrefix: 'Ориентир бюджета:',
    btnAiralo: 'Выбрать eSIM Airalo до вылета',
    btnSeeCarriers: 'Сравнить городские салоны ↓',

    btkEyebrow: 'БЛОКИРОВКА BTK И EU-РОУМИНГ · ХРОНОЛОГИЯ 4 ШАГОВ',
    btkTitle: 'Почему важно всё настроить ДО посадки в Даламане',
    btkSubtitle:
      'Две главные причины провалов у туристов в 2026 году: заблокированные в Турции приложения travel-eSIM и случайное включение домашнего роуминга.',
    btkCriticalTitle: 'Не ждите аэропорта DLM для покупки eSIM!',
    btkCriticalDesc:
      'Регулятор BTK заблокировал с турецких IP-адресов приложения и сайты Airalo, Holafly, Saily и Nomad. Профиль работает без проблем только если вы купили и установили его на телефон ещё дома до вылета.',

    carEyebrow: 'СРАВНЕНИЕ ОПЕРАТОРОВ ПОБЕРЕЖЬЯ',
    carTitle: 'Turkcell, Vodafone и Türk Telekom: городские салоны против DLM',
    carSubtitle:
      'Покрытие на серпантинах и в бухтах сильно отличается — переплата за городской Turkcell часто полностью оправдана.',
    colOperator: 'Оператор / точка продаж',
    colCityPrice: 'Пакет 28 дн. (~20 ГБ)',
    colMountains: 'Горы, каньоны и бухты',
    colCoverage: 'Города и скорость',
    colVerdict: 'Когда выбирать',
    passportTipTitle: 'Правило паспорта и «итоговой цены» в салоне',
    passportTipDesc:
      'Возьмите бумажный оригинал загранпаспорта (фото на телефоне и пластиковые ID не подходят) и сразу спрашивайте: «SIM kart ve aktivasyon dahil toplam fiyat ne kadar?» — чтобы к цене трафика не прибавили скрытую плату за карту.',

    imeiEyebrow: 'ЗАКОН 120 ДНЕЙ И НАЛОГ IMEI 2026',
    imeiTitle: 'Калькулятор лимита работы иностранного телефона с турецкой SIM',
    imeiSubtitle:
      'Обычных отпускников на 1–3 недели это не касается. Но если вы остаётесь в Турции с местной SIM на несколько месяцев — проверьте, когда сработает блокировка BTK.',
    imeiSlotsLabel: 'Сколько слотов IMEI в вашем телефоне:',
    slot1Label: '1 слот (только физ. SIM · 120 дней)',
    slot2Label: 'Dual-SIM (физ. SIM + eSIM · 240 дней)',
    imeiDaysLabel: 'Сколько дней в году пользуетесь турецкой SIM:',
    imeiLimitNote: (maxDays) => `Бесплатный лимит устройства: ${maxDays} дней в календарном году (сброс 1 января)`,
    imeiOkTitle: 'Блокировка IMEI вам НЕ грозит',
    imeiOkDesc:
      'Вы полностью укладываетесь в бесплатный лимит BTK для иностранных аппаратов.',
    imeiSwapTitle: 'Потребуется перенос турецкой SIM на 2-й слот (IMEI 2 / eSIM)',
    imeiSwapDesc:
      'На 121-й день первый IMEI заблокируется в турецких сетях. Просто переставьте/перевыпустите турецкую SIM на второй слот устройства — получите ещё 120 дней (суммарно до 240 дней в году).',
    imeiBlockedTitle: 'Лимит 240 дней исчерпан — выгоднее второй телефон-роутер',
    imeiBlockedDesc:
      'Регистрация иностранного телефона через e-Devlet при наличии ВНЖ в 2026 году стоит 54 258 ₺ (~970 €). Для большинства зимовщиков проще и в 5–8 раз дешевле купить простой местный смартфон в Турции за 6 000–12 000 ₺ и раздавать Wi-Fi.',
    imeiEsimNote:
      'Важно: зарубежные travel-eSIM в режиме роуминга (например, Airalo) счётчик 120 дней местного BTK не запускают.',

    wifiEyebrow: 'WI-FI В РЕГИОНЕ, УДАЛЁНКА И РАЗГОВОРНИК',
    wifiTitle: 'Где брать бесплатный Wi-Fi, как работать удалённо и 5 фраз для салона',
    wifiSubtitle:
      'От паспортных киосков в DLM до стабильных созвонов на виллах Фаральи и полуострова Датча.',
    phrasesTitle: '5 фраз в салоне связи и кафе',
    phrasesSubtitle: 'Покажите на экране продавцу или официанту:',

    faqTitle: 'Частые вопросы о мобильной связи и интернете (2026)',
    crossTitle: 'Связанные гиды по прилёту и жизни в регионе',
    crossLinks: [
      {
        href: '/articles/airport-dalaman',
        title: 'Аэропорт Даламан (DLM)',
        desc: 'Где стоят киоски DLM Free Wi-Fi (240 мин) и шаттлы MUTTAŞ.',
      },
      {
        href: '/articles/currency-exchange-and-payments',
        title: 'Валюта, карты и банкоматы',
        desc: 'Как оплачивать связь и снимать лиры без потерь DCC 8–14%.',
      },
      {
        href: '/articles/travel-budget-and-money-saving-tips',
        title: 'Бюджет поездки и цены 2026',
        desc: 'Сравнение расходов и почему eSIM до вылета экономит 30–40 €.',
      },
      {
        href: '/articles/residency-permit',
        title: 'ВНЖ (İkamet) и долгая жизнь',
        desc: 'Что нужно знать зимовщикам, помимо регистрации смартфона IMEI.',
      },
    ],
  },
  en: {
    wizEyebrow: 'PERSONALIZED CONNECTIVITY WIZARD • 2026',
    wizTitle: 'Pick the Best SIM or eSIM Setup for Your Trip',
    wizSubtitle:
      'Select your trip length, needs (maps only, +90 phone number, or mountain hikes/Zoom), and device support for an instant cost-effective setup.',
    qDuration: '1. How long is your stay?',
    durOptions: [
      { id: 'short', label: 'Up to 14 days (standard holiday)' },
      { id: 'month', label: '15–28 days (one coastal month)' },
      { id: 'quarter', label: '1–4 months (extended / winter stay)' },
      { id: 'long', label: '4–8+ months' },
    ],
    qNeed: '2. How will you use mobile data?',
    needOptions: [
      { id: 'data_only', label: 'Maps, WhatsApp, taxis only' },
      { id: 'local_calls', label: 'Need a +90 Turkish phone number' },
      { id: 'mountains_zoom', label: 'Mountains, remote coves & Zoom' },
    ],
    qDevice: '3. Phone & payment readiness?',
    devOptions: [
      { id: 'esim_ready', label: 'Supports eSIM + online travel card' },
      { id: 'cash_physical', label: 'No eSIM or prefer physical SIM / cash' },
    ],
    recBadge: 'Recommended 2026 Setup',
    recBudgetPrefix: 'Estimated budget:',
    btnAiralo: 'Get Turkey eSIM on Airalo Before Flying',
    btnSeeCarriers: 'Compare Downtown Carriers ↓',

    btkEyebrow: 'BTK BLOCK & ROAMING RULES · 4-STEP TIMELINE',
    btkTitle: 'Why Setup Matters BEFORE Landing at Dalaman',
    btkSubtitle:
      'Two costly surprises trip up tourists in 2026: BTK blocking foreign travel-eSIM apps onshore, and non-EU data roaming charges.',
    btkCriticalTitle: 'Do NOT wait until DLM arrivals to install a travel eSIM!',
    btkCriticalDesc:
      'Regulator BTK restricts Turkish IP access to websites/apps of major international eSIM providers (Airalo, Holafly, Saily, Nomad). Purchase and install your eSIM profile on home Wi-Fi before flying—it connects automatically once you land.',

    carEyebrow: 'COASTAL CARRIER BENCHMARKS',
    carTitle: 'Turkcell vs Vodafone vs Türk Telekom (City Shops vs DLM Kiosks)',
    carSubtitle:
      'Downtown official carrier shops cost roughly half of airport arrivals desks—and Turkcell dominates mountain trails and coves.',
    colOperator: 'Carrier / Store Type',
    colCityPrice: '28-Day Pack (~20 GB)',
    colMountains: 'Mountains, Canyons & Coves',
    colCoverage: 'Towns & Speed',
    colVerdict: 'Best Match',
    passportTipTitle: 'Physical Passport & "Total Price" Rule',
    passportTipDesc:
      'Bring your physical original passport booklet (copies and EU national IDs routinely fail registration) and verify the all-in price including new SIM hardware and line tax before paying.',

    imeiEyebrow: '120-DAY RULE & 54,258 ₺ IMEI TAX CALCULATOR',
    imeiTitle: 'Check How Long Your Foreign Phone Works on Turkish SIMs',
    imeiSubtitle:
      'Short holidaymakers (1–4 weeks) can ignore this completely. Long-stay remote workers using local +90 SIMs should track Turkey’s per-slot BTK hardware clock.',
    imeiSlotsLabel: 'SIM slots / unique IMEIs on your phone:',
    slot1Label: 'Single SIM / 1 IMEI (120 days)',
    slot2Label: 'Dual-SIM: Physical + eSIM (240 days)',
    imeiDaysLabel: 'Days spent in Turkey with a local Turkish SIM:',
    imeiLimitNote: (maxDays) => `Unregistered limit: ${maxDays} days per calendar year (resets Jan 1)`,
    imeiOkTitle: 'Zero BTK Lock Risk',
    imeiOkDesc: 'Your stay fits well inside Turkey’s complimentary unregistered handset allowance.',
    imeiSwapTitle: 'Swap Your Turkish Line to IMEI Slot 2 After Day 120',
    imeiSwapDesc:
      'After 120 days on Slot 1, move your Turkish line onto your phone’s second IMEI (eSIM or secondary physical slot) to unlock another 120 days (up to 240 days/year).',
    imeiBlockedTitle: 'Past 240 Days: Buy a Cheap Local Hotspot Phone Instead',
    imeiBlockedDesc:
      'Permanent foreign IMEI registration in 2026 costs 54,258 ₺ (~€970) plus valid İkamet residency. Almost everyone buys a locally registered Turkish Android phone (6,000–12,000 ₺) solely for local SIM + hotspot.',
    imeiEsimNote:
      'Note: Foreign travel eSIMs running in data roaming (such as Airalo) do not trigger Turkey’s local 120-day BTK subscriber lock.',

    wifiEyebrow: 'COASTAL WI-FI, REMOTE WORK & PHRASES',
    wifiTitle: 'Free Terminal Wi-Fi, Villa Broadband Backups & 5 Shop Phrases',
    wifiSubtitle:
      'Stay online effortlessly from Dalaman arrivals kiosks to remote stone cottages in Faralya and Datça.',
    phrasesTitle: '5 Useful Turkish Phrases for Telecom Shops & Cafés',
    phrasesSubtitle: 'Read aloud or show the clerk on your screen:',

    faqTitle: 'Frequently Asked Questions About Internet & SIMs (2026)',
    crossTitle: 'Related Arrival & Long-Stay Guides',
    crossLinks: [
      {
        href: '/articles/airport-dalaman',
        title: 'Dalaman Airport (DLM)',
        desc: 'Where to find 240-min free Wi-Fi kiosks and MUTTAŞ shuttles.',
      },
      {
        href: '/articles/currency-exchange-and-payments',
        title: 'Money, Exchange & ATM Cards',
        desc: 'Paying for local SIMs in TRY without losing 10% to DCC.',
      },
      {
        href: '/articles/travel-budget-and-money-saving-tips',
        title: 'Travel Budget & 2026 Prices',
        desc: 'How pre-installed eSIMs and city stores save €25–40 on arrival.',
      },
      {
        href: '/articles/residency-permit',
        title: 'Turkish Residency (İkamet)',
        desc: 'Long-term stay rules beyond smartphone IMEI registration.',
      },
    ],
  },
  de: {
    wizEyebrow: 'TARIF- & VERBINDUNGSBERATER • 2026',
    wizTitle: 'Welche SIM oder eSIM passt perfekt zu Ihrer Reise?',
    wizSubtitle:
      'Reisedauer, Nutzungsprofil und Geräte-Setup wählen — wir zeigen sofort die günstigste und zuverlässigste Lösung.',
    qDuration: '1. Wie lange bleiben Sie?',
    durOptions: [
      { id: 'short', label: 'Bis 14 Tage (klassischer Urlaub)' },
      { id: 'month', label: '15–28 Tage (ein Monat am Meer)' },
      { id: 'quarter', label: '1–4 Monate (Überwintern)' },
      { id: 'long', label: '4–8+ Monate' },
    ],
    qNeed: '2. Wofür brauchen Sie das Netz?',
    needOptions: [
      { id: 'data_only', label: 'Nur Maps, WhatsApp & Taxi' },
      { id: 'local_calls', label: 'Türkische +90 Rufnummer nötig' },
      { id: 'mountains_zoom', label: 'Berge, Buchten & Homeoffice-Calls' },
    ],
    qDevice: '3. Gerät & Zahlungsmöglichkeit?',
    devOptions: [
      { id: 'esim_ready', label: 'eSIM-fähig + Kredit-/Debitkarte vorhanden' },
      { id: 'cash_physical', label: 'Kein eSIM oder lieber Barzahlung vor Ort' },
    ],
    recBadge: 'Empfohlene Lösung 2026',
    recBudgetPrefix: 'Kostenrahmen:',
    btnAiralo: 'Reise-eSIM bei Airalo vor Abflug sichern',
    btnSeeCarriers: 'Stadtshops & Tarife vergleichen ↓',

    btkEyebrow: 'KEIN EU-ROAMING & BTK-SPERRE · 4 SCHRITTE',
    btkTitle: 'Warum die Vorbereitung VOR dem Abflug nach Dalaman entscheidend ist',
    btkSubtitle:
      'Zwei typische Kosten- und Technikfallen: fehlendes EU-Roaming in der Türkei sowie gesperrte Reise-eSIM-Apps über türkisches WLAN.',
    btkCriticalTitle: 'Achtung DACH: Kein EU-Roaming + BTK sperrt eSIM-Apps vor Ort!',
    btkCriticalDesc:
      '1) Schalten Sie Daten-Roaming Ihrer deutschen/AT/CH-SIM vor der Landung aus. 2) Kaufen und laden Sie Ihre Reise-eSIM zwingend zu Hause vor Abflug — im türkischen WLAN sind Portale wie Airalo oder Holafly durch die BTK oft blockiert.',

    carEyebrow: 'NETZABDECKUNG & TARIFE IM VERGLEICH',
    carTitle: 'Turkcell, Vodafone & Türk Telekom: Stadtladen statt DLM-Kiosk',
    carSubtitle:
      'In Stadtläden sparen Sie gegenüber Terminal-Händlern rund die Hälfte — und Turkcell überzeugt in Bergdörfern und Buchten.',
    colOperator: 'Anbieter / Verkaufsort',
    colCityPrice: '28-Tage-Paket (~20 GB)',
    colMountains: 'Berge, Schluchten & Buchten',
    colCoverage: 'Orte & Tempo',
    colVerdict: 'Empfehlung',
    passportTipTitle: 'Reisepass-Pflicht & Komplettpreis im Shop',
    passportTipDesc:
      'Nehmen Sie unbedingt den physischen Reisepass mit (deutscher Personalausweis reicht oft technisch nicht!) und fragen Sie ausdrücklich nach dem Endpreis inklusive SIM-Rohling und Aktivierung.',

    imeiEyebrow: '120-TAGE-REGEL & 54.258-₺-IMEI-STEUER',
    imeiTitle: 'Wie lange läuft Ihr deutsches Handy mit einer türkischen SIM?',
    imeiSubtitle:
      'Normale Urlauber betrifft dies nicht. Überwinterer mit lokaler +90-SIM sollten jedoch die IMEI-Frist genau im Blick behalten.',
    imeiSlotsLabel: 'Verfügbare SIM-Slots / IMEIs im Handy:',
    slot1Label: '1 Slot (nur physische SIM · 120 Tage)',
    slot2Label: 'Dual-SIM (physisch + eSIM · 240 Tage)',
    imeiDaysLabel: 'Aufenthaltstage mit türkischer SIM pro Jahr:',
    imeiLimitNote: (maxDays) => `Gratis-Frist pro Gerät: ${maxDays} Tage im Kalenderjahr (Reset am 1. Januar)`,
    imeiOkTitle: 'Keine Sperre zu befürchten',
    imeiOkDesc: 'Ihr Aufenthalt liegt sicher innerhalb der kostenlosen 120-Tage-Frist.',
    imeiSwapTitle: 'Nach Tag 120 auf die zweite IMEI (eSIM-Slot) wechseln',
    imeiSwapDesc:
      'Nach 120 Tagen wird Slot 1 für türkische Netze gesperrt. Übertragen Sie die türkische Nummer einfach auf Ihren zweiten IMEI-Slot für weitere 120 Tage (bis 240 Tage/Jahr).',
    imeiBlockedTitle: 'Über 240 Tage: Zweithandy in der Türkei statt 970 € Steuer',
    imeiBlockedDesc:
      'Die dauerhafte Registrierung kostet 2026 unglaubliche 54.258 ₺ (~970 €) plus Aufenthaltstitel. Günstiger ist fast immer ein schlichtes türkisches Zweithandy (6.000–12.000 ₺) als mobiler Hotspot.',
    imeiEsimNote:
      'Hinweis: Ausländische Reise-eSIMs im Roaming (z. B. Airalo) lösen die lokale 120-Tage-Sperre nicht aus.',

    wifiEyebrow: 'WLAN VOR ORT, HOMEOFFICE & SPRACHFÜHRER',
    wifiTitle: 'Terminal-WLAN (240 Min.), Tipps fürs Homeoffice & 5 Sätze im Shop',
    wifiSubtitle:
      'Vom weißen Pass-Kiosk am DLM bis zur stabilen Videokonferenz in Faralya oder Datça.',
    phrasesTitle: '5 hilfreiche Sätze für Handyladen & Café',
    phrasesSubtitle: 'Einfach vorzeigen — vermeidet Missverständnisse beim Preis:',

    faqTitle: 'Häufige Fragen zu Internet, eSIM & SIM-Karten (2026)',
    crossTitle: 'Weitere hilfreiche Reiseplanungs-Guides',
    crossLinks: [
      {
        href: '/articles/airport-dalaman',
        title: 'Flughafen Dalaman (DLM)',
        desc: 'Alles zum 240-Min.-Gratis-WLAN-Kiosk und MUTTAŞ-Bussen.',
      },
      {
        href: '/articles/currency-exchange-and-payments',
        title: 'Währung, Karten & Geldautomaten',
        desc: 'Stadtpakete fair in TRY zahlen ohne 10 % DCC-Aufschlag.',
      },
      {
        href: '/articles/travel-budget-and-money-saving-tips',
        title: 'Reisebudget & Preise 2026',
        desc: 'Warum vorab geladene eSIMs 30–40 € Reisebudget einsparen.',
      },
      {
        href: '/articles/residency-permit',
        title: 'Aufenthaltserlaubnis (İkamet)',
        desc: 'Wichtig für Langzeitgäste neben dem Thema IMEI.',
      },
    ],
  },
  tr: {
    wizEyebrow: 'SEYAHAT SENARYOSUNA GÖRE BAĞLANTI SEÇİCİ • 2026',
    wizTitle: 'Yurt Dışı Misafirler ve Uzaktan Çalışanlar İçin En Doğru Hat Seçimi',
    wizSubtitle:
      'Kalış süresi, kullanım amacı ve cihaz desteğini seçin; en ekonomik ve kesintisiz bağlantı planını hemen görün.',
    qDuration: '1. Bölgede kalış süreniz?',
    durOptions: [
      { id: 'short', label: '14 güne kadar (kısa tatil)' },
      { id: 'month', label: '15–28 gün (1 aylık yaz tatili)' },
      { id: 'quarter', label: '1–4 ay (uzun kalış / kışlama)' },
      { id: 'long', label: '4–8+ ay' },
    ],
    qNeed: '2. Öncelikli ihtiyaç nedir?',
    needOptions: [
      { id: 'data_only', label: 'Sadece harita, WhatsApp, taksi' },
      { id: 'local_calls', label: 'Yerel +90 hat veya SMS gerekli' },
      { id: 'mountains_zoom', label: 'Koylar, dağ geçitleri & Zoom' },
    ],
    qDevice: '3. Telefon ve ödeme durumu?',
    devOptions: [
      { id: 'esim_ready', label: 'eSIM destekli + çevrimiçi kart' },
      { id: 'cash_physical', label: 'Yalnızca fiziksel SIM / bayi alışverişi' },
    ],
    recBadge: '2026 İçin Önerilen Çözüm',
    recBudgetPrefix: 'Tahmini bütçe:',
    btnAiralo: 'Uçuş Öncesi Airalo Türkiye eSIM’i Gör',
    btnSeeCarriers: 'İlçe Bayii Fiyatlarını Karşılaştır ↓',

    btkEyebrow: 'BTK eSIM DÜZENLEMESİ VE İNİŞ ADIMLARI',
    btkTitle: 'Yurt Dışından Gelen Misafirler Neden Uçuş Öncesi Hazırlanmalı?',
    btkSubtitle:
      'Türkiye içi IP engeli nedeniyle yabancı travel-eSIM uygulamaları inişten sonra açılmayabilir ve DLM stantları ilçe bayilerinin iki katı fiyat isteyebilir.',
    btkCriticalTitle: 'Yabancı travel-eSIM profilini mutlaka uçuş ÖNCESİ yükleyin!',
    btkCriticalDesc:
      'Airalo, Holafly ve Saily gibi yurt dışı eSIM sitelerine Türkiye IP’lerinden erişim kısıtlıdır; profili yurt dışındayken kurup inişte aktive etmek gerekir. DLM geliş salonunda ise 240 dk ücretsiz terminal Wi-Fi mevcuttur.',

    carEyebrow: 'MUĞLA VE KAŞ HATTINDA OPERATÖR PERFORMANSI',
    carTitle: 'Turkcell, Vodafone ve Türk Telekom: Dağ/Koy Çekimi ve Fiyatlar',
    carSubtitle:
      'İlçe merkezlerinde üç operatör de hızlıdır; ancak Faralya, Knidos ve Sarsala gibi kıvrımlı orman koylarında fark belirginleşir.',
    colOperator: 'Operatör / Satış Noktası',
    colCityPrice: '28 Gün Turist Paketi (~20 GB)',
    colMountains: 'Koylar, Kanyon ve Dağ Yolları',
    colCoverage: 'Merkez Hızı ve Kullanım',
    colVerdict: 'Kimin İçin İdeal?',
    passportTipTitle: 'Yabancı Misafirler İçin Pasaport ve Toplam Fiyat Kontrolü',
    passportTipDesc:
      'Yabancı pasaportlu misafirler bayiye orijinal pasaportlarıyla gitmeli ve sürpriz açılış/kart bedeli eklenmemesi için «SIM kart ve aktivasyon dahil toplam fiyat ne kadar?» diye sormalıdır.',

    imeiEyebrow: '120+120 GÜN KURALI VE 54.258 ₺ IMEI HARCI',
    imeiTitle: 'Yurt Dışı Telefonların Türkiye SIM Kartıyla Kullanım Süresi Hesaplayıcısı',
    imeiSubtitle:
      'Kısa tatilciler için sorun olmaz; ancak birkaç ay kalan gurbetçiler ve yabancı misafirler yerli SIM takıldığında başlayan BTK süresini buradan kontrol edebilir.',
    imeiSlotsLabel: 'Telefondaki IMEI / hat yuvası sayısı:',
    slot1Label: 'Tek Hat / 1 IMEI (120 gün)',
    slot2Label: 'Çift Hat: Fiziksel + eSIM (240 gün)',
    imeiDaysLabel: 'Yerli Türk SIM kartıyla yılda kaç gün kullanılacak:',
    imeiLimitNote: (maxDays) => `Kayıtsız ücretsiz kullanım hakkı: Yılda ${maxDays} gün (1 Ocak’ta sıfırlanır)`,
    imeiOkTitle: 'IMEI Kapanma Riski Yok',
    imeiOkDesc: 'Süre yasal 120 günlük kayıtsız kullanım sınırının tamamen içinde kalıyor.',
    imeiSwapTitle: '120. Günden Sonra İkinci IMEI Yuvasına (eSIM) Geçilmeli',
    imeiSwapDesc:
      'İlk IMEI 120 günü doldurduğunda yerel şebekeye kapanır; hattı telefonun ikinci IMEI yuvasına (fiziksel 2. yuva veya eSIM) geçirerek 120 gün daha (yılda toplam 240 gün) kullanabilirsiniz.',
    imeiBlockedTitle: '240 Gün Sonrası: 54.258 ₺ Harç Yerine Yerli Yedek Cihaz Daha Mantıklı',
    imeiBlockedDesc:
      '2026 pasaport kayıt harcı 54.258 ₺’ye ulaşmıştır (ikamet şartıyla). Uzun kalan pek çok kişi harç yerine Türkiye içinden 6.000–12.000 ₺ bandında yerli kayıtlı ekonomik bir ikinci cihaz alıp hotspot yapmaktadır.',
    imeiEsimNote:
      'Not: Yurt dışı roaming ile çalışan uluslararası travel-eSIM hatları yerel 120 gün sayacını tetiklemez.',

    wifiEyebrow: 'BÖLGEDE WI-FI, UZAKTAN ÇALIŞMA VE BAYİ CÜMLELERİ',
    wifiTitle: 'DLM 240 Dk Ücretsiz Wi-Fi, Kırsalda Uzaktan Çalışma ve 5 Pratik İfade',
    wifiSubtitle:
      'Havalimanı inişinden Faralya ve Datça köylerindeki görüntülü toplantılara kesintisiz çözüm.',
    phrasesTitle: 'Bayi ve Kafelerde İşe Yarayan 5 İfade',
    phrasesSubtitle: 'Yabancı misafirlerinizin telefonda gösterebileceği net cümleler:',

    faqTitle: 'İnternet, eSIM ve IMEI Hakkında Sık Sorulan Sorular',
    crossTitle: 'İlgili Ulaşım ve Yaşam Rehberleri',
    crossLinks: [
      {
        href: '/articles/airport-dalaman',
        title: 'Dalaman Havalimanı (DLM)',
        desc: '240 dk ücretsiz terminal Wi-Fi kioskları ve MUTTAŞ servisleri.',
      },
      {
        href: '/articles/currency-exchange-and-payments',
        title: 'Döviz, Kartlar ve TAM ATM',
        desc: 'Bayi ödemelerinde TL seçerek kur farkını önleme rehberi.',
      },
      {
        href: '/articles/travel-budget-and-money-saving-tips',
        title: '2026 Tatil Bütçesi & Fiyatlar',
        desc: 'Uçuş öncesi eSIM ve şehir içi bayi seçiminin bütçeye katkısı.',
      },
      {
        href: '/articles/residency-permit',
        title: 'Türkiye’de İkamet İzni (İkamet)',
        desc: 'Uzun süreli kalışlarda IMEI dışında bilinmesi gereken prosedürler.',
      },
    ],
  },
};

export default function ConnectivityClient({ locale: rawLocale }: { locale: string }) {
  const locale = resolveConnectivityLocale(rawLocale);
  const t = UI_COPY[locale];

  // Connection Wizard State
  const [stayDuration, setStayDuration] = useState<StayDurationId>('short');
  const [needType, setNeedType] = useState<NeedTypeId>('data_only');
  const [deviceSetup, setDeviceSetup] = useState<DeviceSetupId>('esim_ready');

  // IMEI 120-Day Rule Calculator State
  const [dualSim, setDualSim] = useState<boolean>(true);
  const [localSimDays, setLocalSimDays] = useState<number>(30);

  // FAQ State
  const [openFaqId, setOpenFaqId] = useState<string>(
    CONNECTIVITY_FAQS[0]?.id || 'faq-btk-block'
  );

  const wizardResult = useMemo(() => {
    const canUsePreloadedEsim =
      deviceSetup === 'esim_ready' &&
      needType !== 'local_calls' &&
      (stayDuration === 'short' || stayDuration === 'month');

    if (canUsePreloadedEsim) {
      return {
        mode: 'esim' as const,
        budget:
          stayDuration === 'short'
            ? locale === 'ru'
              ? '~5–15 € до вылета'
              : '~€5–15 before flying'
            : locale === 'ru'
            ? '~15–28 € до вылета'
            : '~€15–28 before flying',
        headline: {
          ru: 'Идеально: установите travel-eSIM (Airalo) ещё дома до вылета',
          en: 'Best Match: Pre-Install a Travel eSIM (Airalo) Before Boarding',
          de: 'Optimal: Reise-eSIM (Airalo) noch vor Abflug zu Hause laden',
          tr: 'En İdeal Seçim: Uçuş Öncesi Travel eSIM (Airalo) Yükleyin',
        }[locale],
        reason: {
          ru:
            needType === 'mountains_zoom'
              ? 'Вам не придётся переплачивать 45–60 € в аэропорту DLM или идти с паспортом в салон. Заранее загруженный профиль eSIM после посадки сам подключается к вышкам (идеально искать тариф с роумингом в сети Turkcell для гор).'
              : 'Экономия 25–40 € против стоек в DLM, без визита в салон с паспортом и без запуска счётчика 120 дней IMEI. Помните о блокировке BTK: скачайте профиль до посадки в самолёт!',
          en:
            needType === 'mountains_zoom'
              ? 'Saves €25–40 vs airport counters with zero passport paperwork. Download at home before Turkey’s BTK block applies, and pick an eSIM partner roaming onto Turkcell towers for mountains.'
              : 'Saves €25–40 over DLM kiosks, skips store queues, and never touches the 120-day IMEI timer. Must be bought and downloaded BEFORE flying due to BTK’s onshore block.',
          de: 'Spart 25–40 € gegenüber Terminal-Ständen, keine Passregistrierung nötig und kein Verbrauch der 120-Tage-Frist. Wegen BTK zwingend noch im Heimat-WLAN installieren!',
          tr: 'Havalimanı farkı ödemeden ve bayi sırası beklemeden uçuş öncesi yüklenen eSIM inişte doğrudan bağlanır; ayrıca 120 gün IMEI sayacını başlatmaz.',
        }[locale],
      };
    }

    if (stayDuration === 'long') {
      return {
        mode: 'longstay' as const,
        budget: `1 000–1 800 ₺/мес + ${LOCAL_HOTSPOT_PHONE_TRY} (2-й смартфон)`,
        headline: {
          ru: 'Длительная зимовка (4–8+ мес.): городской Turkcell + правило Dual-SIM / местный роутер',
          en: 'Long Stay (4–8+ Months): Downtown Turkcell + Dual-SIM or Local Hotspot Phone',
          de: 'Langzeitaufenthalt: Stadt-Turkcell + Dual-SIM oder Zweithandy statt 970 € Steuer',
          tr: 'Uzun Kalış (4–8+ Ay): İlçe Bayiinden Turkcell + Çift IMEI / Yedek Cihaz',
        }[locale],
        reason: {
          ru: `Для длительного проживания берите сим-карту в официальном городском салоне (Turkcell для гор и стабильных звонков Zoom). На телефоне с eSIM + физ. слотом используйте 120+120 дней, а дальше дешевле купить простой турецкий смартфон под точку доступа (${LOCAL_HOTSPOT_PHONE_TRY}), чем платить налог IMEI ${IMEI_TAX_2026_TRY.toLocaleString('ru-RU')} ₺.`,
          en: `Pick up a local Turkcell line at a downtown shop using your passport. Rotate Slot 1 + eSIM Slot 2 for 240 days total, or grab a local Turkish handset (${LOCAL_HOTSPOT_PHONE_TRY}) rather than paying the 54,258 ₺ IMEI tax.`,
          de: `Holen Sie sich im Ort eine Turkcell-SIM per Reisepass, nutzen Sie 120+120 Tage per Dual-SIM und kaufen Sie ab Monat 8 lieber ein simples türkisches Zweithandy statt 54.258 ₺ Steuer.`,
          tr: `İlçe merkezinden pasaportla Turkcell hat çıkarın; 120+120 gün Dual-SIM hakkı bitince 54.258 ₺ IMEI harcı ödemek yerine yerli yedek telefon (${LOCAL_HOTSPOT_PHONE_TRY}) almak çok daha kârlıdır.`,
        }[locale],
      };
    }

    return {
      mode: 'city_sim' as const,
      budget:
        needType === 'mountains_zoom'
          ? '~1 800 ₺ (~32–42 € в городе)'
          : '1 000–1 800 ₺ (~23–42 € в городе)',
      headline: {
        ru:
          needType === 'mountains_zoom'
            ? 'Лучший выбор: физическая SIM или местная eSIM Turkcell в городском салоне'
            : 'Оптимально: местная SIM (Turkcell / Vodafone) в городе после DLM Wi-Fi',
        en:
          needType === 'mountains_zoom'
            ? 'Best Match: Physical or Local eSIM From Turkcell Downtown'
            : 'Best Match: Downtown Carrier Pack (Turkcell / Vodafone) After Free DLM Wi-Fi',
        de:
          needType === 'mountains_zoom'
            ? 'Empfehlung: Turkcell-Paket aus dem Stadtladen (bestes Bergnetz)'
            : 'Empfehlung: Lokale Touristen-SIM im Stadtladen nach 240 Min. DLM-WLAN',
        tr:
          needType === 'mountains_zoom'
            ? 'En İyi Seçim: İlçe Merkezinden Turkcell Paketi (Dağ/Koy Lideri)'
            : 'En İyi Seçim: Ücretsiz DLM Wi-Fi Sonrası İlçe Bayiinden Turist Paketi',
      }[locale],
      reason: {
        ru: 'Пройдите мимо стоек за 45–60 € в зале прилёта DLM (воспользуйтесь 240 мин бесплатного DLM Free Wi-Fi у белого киоска). В центре Даламана, Фетхие или Мармариса с оригиналом паспорта тот же пакет на 20 ГБ с турецким номером +90 обойдётся в 1 000–1 800 ₺.',
        en: 'Walk past the €45–60 arrivals desks using free 240-min DLM terminal Wi-Fi, then visit an official Turkcell or Vodafone shop downtown with your original passport for a 20 GB +90 plan at standard local rates.',
        de: 'Nutzen Sie am Terminal 240 Min. Gratis-WLAN, fahren Sie in den Ort und kaufen dort mit Reisepass ein reguläres 20-GB-Paket für ca. 1.000–1.800 ₺ statt 45–60 € im Terminal.',
        tr: 'Havalimanı stantları yerine terminaldeki 240 dk ücretsiz Wi-Fi ile merkeze geçip orijinal pasaportunuzla resmi Turkcell/Vodafone mağazasından normal fiyatla hat çıkarın.',
      }[locale],
    };
  }, [stayDuration, needType, deviceSetup, locale]);

  const maxFreeDays = dualSim ? 240 : 120;
  const imeiStatus = useMemo(() => {
    if (localSimDays <= 120) {
      return {
        tone: 'ok' as const,
        title: t.imeiOkTitle,
        desc: t.imeiOkDesc,
      };
    }
    if (dualSim && localSimDays <= 240) {
      return {
        tone: 'swap' as const,
        title: t.imeiSwapTitle,
        desc: t.imeiSwapDesc,
      };
    }
    return {
      tone: 'blocked' as const,
      title: t.imeiBlockedTitle,
      desc: t.imeiBlockedDesc,
    };
  }, [dualSim, localSimDays, t]);

  return (
    <div className="space-y-12 md:space-y-16">
      {/* ===================================================================== */}
      {/* 1. PERSONALIZED CONNECTION WIZARD                                     */}
      {/* ===================================================================== */}
      <section
        id="selector-wizard"
        className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6"
      >
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-cyan-700 block">
            {t.wizEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <FaMobileAlt className="text-cyan-600 flex-shrink-0" size={24} />
            <span>{t.wizTitle}</span>
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.wizSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* 3 Selector Questions */}
          <div className="xl:col-span-7 space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
                {t.qDuration}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {t.durOptions.map((opt) => {
                  const active = stayDuration === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setStayDuration(opt.id)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-extrabold transition-colors ${
                        active
                          ? 'border-cyan-600 bg-cyan-50 text-cyan-950'
                          : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
                {t.qNeed}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {t.needOptions.map((opt) => {
                  const active = needType === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setNeedType(opt.id)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-extrabold transition-colors ${
                        active
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                          : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
                {t.qDevice}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {t.devOptions.map((opt) => {
                  const active = deviceSetup === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDeviceSetup(opt.id)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-extrabold transition-colors ${
                        active
                          ? 'border-cyan-600 bg-cyan-50 text-cyan-950'
                          : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Recommendation Card */}
          <div className="xl:col-span-5 rounded-3xl bg-gradient-to-br from-sky-50 via-white to-cyan-50 text-slate-900 p-6 md:p-7 space-y-4 shadow-sm border border-sky-200/80">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-extrabold uppercase">
              <FaCheckCircle size={11} />
              <span>{t.recBadge}</span>
            </span>

            <h3 className="text-lg font-extrabold text-slate-900 leading-snug">{wizardResult.headline}</h3>

            <div className="inline-block px-3.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs font-extrabold text-amber-800">
              {t.recBudgetPrefix} {wizardResult.budget}
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {wizardResult.reason}
            </p>

            <div className="pt-2 space-y-2">
              {wizardResult.mode === 'esim' && (
                <a
                  href={getAiraloTurkeyUrl({ subId: 'connectivity_hub_wizard' })}
                  target="_blank"
                  rel={AFFILIATE_LINK_REL}
                  className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                >
                  <span>{t.btnAiralo}</span>
                  <FaExternalLinkAlt size={10} />
                </a>
              )}
              <a
                href="#carriers-compare"
                className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-sky-50 border border-slate-200 text-cyan-800 text-xs font-bold inline-flex items-center justify-center transition-colors"
              >
                {t.btnSeeCarriers}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. BTK ESIM BLOCK ALERT & 4-STEP CHRONOLOGY                           */}
      {/* ===================================================================== */}
      <section id="btk-esim-alert" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-rose-700 block">
            {t.btkEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
            {t.btkTitle}
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.btkSubtitle}</p>
        </div>

        {/* Highlighted BTK Alert */}
        <div className="rounded-3xl border border-amber-300 bg-amber-50 p-5 md:p-6 flex items-start gap-4">
          <div className="w-11 h-11 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
            <FaExclamationTriangle size={20} />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-extrabold text-amber-950">{t.btkCriticalTitle}</h3>
            <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">{t.btkCriticalDesc}</p>
          </div>
        </div>

        {/* 4 Chronological Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {PRE_FLIGHT_STEPS.map((st) => (
            <div
              key={st.id}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="w-8 h-8 rounded-full bg-cyan-600 text-white text-xs font-extrabold inline-flex items-center justify-center">
                  {st.stepNumber}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800 text-[10px] font-extrabold uppercase">
                  {st.whereBadge[locale]}
                </span>
              </div>
              <h3 className="text-sm font-extrabold text-slate-900 leading-snug">
                {st.title[locale]}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">{st.description[locale]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. CARRIERS COMPARISON TABLE (CITY SHOPS VS AIRPORT DLM)              */}
      {/* ===================================================================== */}
      <section
        id="carriers-compare"
        className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6"
      >
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 block">
            {t.carEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <FaSignal className="text-emerald-600 flex-shrink-0" size={22} />
            <span>{t.carTitle}</span>
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.carSubtitle}</p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-sky-50 text-slate-800 border-b border-slate-200">
                <th className="py-3 px-4 font-bold">{t.colOperator}</th>
                <th className="py-3 px-4 font-bold whitespace-nowrap">{t.colCityPrice}</th>
                <th className="py-3 px-4 font-bold">{t.colMountains}</th>
                <th className="py-3 px-4 font-bold">{t.colCoverage}</th>
                <th className="py-3 px-4 font-bold">{t.colVerdict}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CARRIER_COMPARISON_2026.map((row) => {
                const rowBg = row.tier === 'markup' ? 'bg-rose-50/50' : 'hover:bg-slate-50/80';
                const priceColor =
                  row.tier === 'markup' ? 'text-rose-700' : 'text-emerald-700';
                return (
                  <tr key={row.id} className={rowBg}>
                    <td className="py-3.5 px-4 font-extrabold text-slate-900 whitespace-nowrap">
                      {row.name}
                    </td>
                    <td className={`py-3.5 px-4 font-extrabold whitespace-nowrap ${priceColor}`}>
                      {row.cityPriceTry}{' '}
                      <span className="text-xs font-bold text-slate-500">({row.cityPriceEur})</span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-800">
                      {row.mountainSignal[locale]}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 leading-relaxed">
                      {row.cityCoverage[locale]}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-600 leading-relaxed">
                      {row.verdict[locale]}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 flex items-start gap-3">
          <FaPassport className="text-sky-700 mt-0.5 flex-shrink-0" size={18} />
          <div className="space-y-0.5">
            <h3 className="text-xs sm:text-sm font-extrabold text-sky-950">
              {t.passportTipTitle}
            </h3>
            <p className="text-xs text-sky-900 leading-relaxed">{t.passportTipDesc}</p>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. 120-DAY IMEI CALCULATOR & 54,258 TRY REGISTRATION TAX              */}
      {/* ===================================================================== */}
      <section
        id="imei-120-calc"
        className="scroll-mt-24 bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-6"
      >
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-700 block">
            {t.imeiEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <FaClock className="text-amber-600 flex-shrink-0" size={22} />
            <span>{t.imeiTitle}</span>
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.imeiSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls */}
          <div className="lg:col-span-6 space-y-5 bg-slate-50 rounded-2xl p-5 border border-slate-200">
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
                {t.imeiSlotsLabel}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setDualSim(false)}
                  className={`p-3 rounded-xl border text-left text-xs font-extrabold transition-colors ${
                    !dualSim
                      ? 'border-cyan-600 bg-cyan-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {t.slot1Label}
                </button>
                <button
                  type="button"
                  onClick={() => setDualSim(true)}
                  className={`p-3 rounded-xl border text-left text-xs font-extrabold transition-colors ${
                    dualSim
                      ? 'border-cyan-700 bg-cyan-700 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {t.slot2Label}
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span>{t.imeiDaysLabel}</span>
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold">
                  {localSimDays} d
                </span>
              </div>
              <input
                type="range"
                min={7}
                max={365}
                value={localSimDays}
                onChange={(e) => setLocalSimDays(Number(e.target.value))}
                aria-label={t.imeiDaysLabel}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                <span>7</span>
                <span>120</span>
                <span>240</span>
                <span>365</span>
              </div>
              <div className="text-xs font-bold text-slate-600">{t.imeiLimitNote(maxFreeDays)}</div>
            </div>
          </div>

          {/* Verdict Box */}
          <div className="lg:col-span-6 space-y-4">
            <div
              className={`rounded-3xl p-6 border space-y-2.5 ${
                imeiStatus.tone === 'ok'
                  ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950'
                  : imeiStatus.tone === 'swap'
                  ? 'border-amber-300 bg-amber-50 text-amber-950'
                  : 'border-rose-300 bg-rose-50 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-2 text-base font-extrabold">
                {imeiStatus.tone === 'ok' ? (
                  <FaCheckCircle className="text-emerald-600 flex-shrink-0" size={18} />
                ) : (
                  <FaExclamationTriangle
                    className={
                      imeiStatus.tone === 'swap'
                        ? 'text-amber-600 flex-shrink-0'
                        : 'text-rose-600 flex-shrink-0'
                    }
                    size={18}
                  />
                )}
                <span>{imeiStatus.title}</span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed">{imeiStatus.desc}</p>
            </div>

            <div className="rounded-2xl border border-sky-200 bg-sky-50/80 text-slate-800 p-4 flex items-start gap-3 text-xs leading-relaxed">
              <FaShieldAlt className="text-cyan-600 mt-0.5 flex-shrink-0" size={15} />
              <div className="space-y-1">
                <div>{t.imeiEsimNote}</div>
                <div className="text-amber-700 font-bold">
                  IMEI Tax 2026: {IMEI_TAX_2026_TRY.toLocaleString('en-US')} ₺ (~€
                  {IMEI_TAX_2026_EUR_APPROX})
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. WI-FI, REMOTE WORK & 5 TELECOM PHRASES                             */}
      {/* ===================================================================== */}
      <section id="wifi-remote" className="scroll-mt-24 space-y-8">
        <div className="space-y-1.5">
          <span className="text-xs font-extrabold uppercase tracking-widest text-sky-700 block">
            {t.wifiEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <FaWifi className="text-sky-600 flex-shrink-0" size={22} />
            <span>{t.wifiTitle}</span>
          </h2>
          <p className="text-sm text-slate-600 max-w-3xl leading-relaxed">{t.wifiSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {WIFI_AND_REMOTE_SPOTS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-2.5"
            >
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-[10px] font-extrabold uppercase">
                {item.badge[locale]}
              </span>
              <h3 className="text-base font-extrabold text-slate-900">{item.title[locale]}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.description[locale]}
              </p>
            </div>
          ))}
        </div>

        {/* 5 Turkish Telecom Phrases */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-4">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <FaCommentDots className="text-cyan-700" size={16} />
              <span>{t.phrasesTitle}</span>
            </h3>
            <p className="text-xs text-slate-600 mt-1">{t.phrasesSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {TELECOM_PHRASES.map((phr) => (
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
      <section id="connectivity-faq" className="scroll-mt-24 space-y-6">
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/80 shadow-sm space-y-4">
          <h2 className="text-xl md:text-2xl font-extrabold text-slate-900">{t.faqTitle}</h2>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
            {CONNECTIVITY_FAQS.map((faq) => {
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
            <FaSimCard size={13} className="text-cyan-700" />
            <span>{t.crossTitle}</span>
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
