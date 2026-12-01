"use client";

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  FaArrowRight,
  FaBalanceScale,
  FaCalculator,
  FaCheck,
  FaChevronDown,
  FaExternalLinkAlt,
  FaHome,
  FaHotel,
  FaInfoCircle,
  FaKey,
  FaMapMarkerAlt,
  FaSearch,
  FaShieldAlt,
  FaSnowflake,
} from 'react-icons/fa';
import {
  DUE_DILIGENCE_CHECKLIST,
  PROPERTY_LAWS_2026,
  REAL_ESTATE_DISTRICTS,
  REAL_ESTATE_FAQS,
  SEARCH_CHANNELS,
  resolveRealEstateLocale,
  type DistrictGoalFilter,
  type LocaleCode,
  type RealEstateMode,
} from '@/lib/real-estate-hub';
import LeadRequestForm from '@/app/components/LeadRequestForm';

interface RealEstateUiCopy {
  calcEyebrow: string;
  calcTitle: string;
  calcSubtitle: string;
  tabBuy: string;
  tabRent: string;

  buyPriceLabel: string;
  buyAgencyToggle: string;
  buyPresetsLabel: string;
  usdApproxLabel: string;
  tapuTaxLabel: string;
  ekspertizFixedLabel: string;
  agencyFeeBuyLabel: string;
  totalBuyCashLabel: string;
  ikametStatusLabel: string;
  ikametFail: string;
  ikametPass: string;
  citizenshipPass: string;

  rentMonthlyLabel: string;
  rentDepositLabel: string;
  rentOneMonth: string;
  rentTwoMonths: string;
  rentAgencyToggle: string;
  rentFirstMonth: string;
  rentSecurityDeposit: string;
  rentAgencyCommission: string;
  rentNotaryUtilities: string;
  rentTotalMoveIn: string;
  rentAidatHint: string;

  distEyebrow: string;
  distTitle: string;
  distSubtitle: string;
  goalFilters: { id: DistrictGoalFilter; label: string }[];
  buyLabel: string;
  rentLabel: string;
  aidatLabel: string;
  winterLabel: string;
  mahalleLabel: string;
  prosLabel: string;
  consLabel: string;

  lawsEyebrow: string;
  lawsTitle: string;
  lawsSubtitle: string;

  checkEyebrow: string;
  checkTitle: string;
  checkSubtitle: string;
  progressLabel: string;
  resetLabel: string;

  searchEyebrow: string;
  searchTitle: string;
  searchSubtitle: string;
  visitBtn: string;
  hotelsBtn: string;
  relatedLabel: string;
  relatedLinks: { href: string; label: string }[];

  faqTitle: string;
  disclaimerTitle: string;
  disclaimerBody: string;
}

const EUR_TO_USD = 1.08;

const UI_COPY: Record<LocaleCode, RealEstateUiCopy> = {
  ru: {
    calcEyebrow: 'СЦЕНАРИЙ И КАЛЬКУЛЯТОР РАСХОДОВ • 2026',
    calcTitle: 'Сколько денег нужно в реальности: покупка (ТАПУ) или долгая аренда',
    calcSubtitle:
      'Переключите режим между покупкой недвижимости и долгосрочной арендой. Калькулятор покажет обязательные налоги, сборы и прохождение порога ВНЖ $200 000 USD.',
    tabBuy: 'Покупка (ТАПУ, ВНЖ и налоги)',
    tabRent: 'Долгосрочная аренда (1–12 мес.)',

    buyPriceLabel: 'Цена объекта в EUR (€)',
    buyAgencyToggle: 'Сделка через агентство (+2% комиссия + 20% KDV)',
    buyPresetsLabel: 'Быстрые сценарии:',
    usdApproxLabel: 'Эквивалент в USD (~1.08):',
    tapuTaxLabel: 'Налог на переход права (Tapu Harcı 4%):',
    ekspertizFixedLabel: 'Оценка Ekspertiz + переводчик + DASK + Кадастр:',
    agencyFeeBuyLabel: 'Комиссия агентства (до 2% + 20% KDV):',
    totalBuyCashLabel: 'Итого бюджет сделки на руках:',
    ikametStatusLabel: 'Статус для ВНЖ / Гражданства:',
    ikametFail:
      'Ниже порога $200 000 USD — права на ВНЖ собственника (Taşınmaz) этот объект НЕ даёт.',
    ikametPass:
      'От $200 000 USD — проходит порог для ВНЖ собственника (при условии статуса konut и открытого mahalle <20%).',
    citizenshipPass:
      'От $400 000 USD — проходит не только ВНЖ, но и программу турецкого гражданства с холдом 3 года.',

    rentMonthlyLabel: 'Месячная ставка аренды (€ / мес.)',
    rentDepositLabel: 'Страховой депозит:',
    rentOneMonth: '1 месяц',
    rentTwoMonths: '2 месяца (часто с мебелью)',
    rentAgencyToggle: 'Через агентство (1 мес. + 20% KDV)',
    rentFirstMonth: 'Первый месяц аренды:',
    rentSecurityDeposit: 'Возвратный депозит:',
    rentAgencyCommission: 'Комиссия риелтора (+20% KDV):',
    rentNotaryUtilities: 'Нотариус (Kira Sözleşmesi) + депозиты счётчиков:',
    rentTotalMoveIn: 'Итого бюджет входа в день заселения:',
    rentAidatHint:
      'Отдельно каждый месяц оплачиваются вода/свет по счётчику и обязательный айдат комплекса (€15–€350 в зависимости от района и бассейна).',

    distEyebrow: 'ГЕОГРАФИЯ РЫНКА ОТ ДАТЧИ ДО КАША',
    distTitle: '6 ключевых локаций для жизни, зимовки и инвестиций',
    distSubtitle:
      'Сравните реальные вилки цен покупки и аренды, зимний характер районов и статус закрытых кварталов.',
    goalFilters: [
      { id: 'all', label: 'Все 6 районов' },
      { id: 'year_round', label: 'Круглый год' },
      { id: 'wintering', label: 'Зимовка 3–6 мес.' },
      { id: 'investment', label: 'Рост / Инвестиции' },
      { id: 'villa_premium', label: 'Вилла-премиум' },
    ],
    buyLabel: 'Покупка (ориентир)',
    rentLabel: 'Аренда (долгий срок)',
    aidatLabel: 'Айдат / мес.',
    winterLabel: 'Жизнь зимой:',
    mahalleLabel: 'Статус ВНЖ / махалле:',
    prosLabel: 'Плюсы:',
    consLabel: 'Нюансы:',

    lawsEyebrow: 'ЧТО ИЗМЕНИЛОСЬ В ЗАКОНАХ К 2026 ГОДУ',
    lawsTitle: '4 критических правила, которые ломают старые советы 2020–2021 гг.',
    lawsSubtitle:
      'Проверьте свой сценарий до внесения задатка — закон №7464 и порог $200k полностью перекроили рынок.',

    checkEyebrow: 'САМОПРОВЕРКА ДО ВНЕСЕНИЯ ЗАДАТКА',
    checkTitle: 'Чеклист юридической чистоты (Due Diligence) из 6 шагов',
    checkSubtitle:
      'Отмечайте пункты при проверке квартиры или дома — эти шаги страхуют от недостроев без İskan и чужих долгов.',
    progressLabel: 'Проверено:',
    resetLabel: 'Сбросить',

    searchEyebrow: 'АНАЛИТИКА И ОТКРЫТЫЕ БАЗЫ (БЕЗ НАВЯЗАННЫХ ЗАЯВОК)',
    searchTitle: 'Где искать объекты самостоятельно и проверять кадастр',
    searchSubtitle:
      'Мы не собираем лиды и не навязываем посредников — используйте прямые турецкие базы и государственные реестры.',
    visitBtn: 'Открыть ресурс',
    hotelsBtn: 'Нужен отпуск на 5–21 день? → Отели и виллы',
    relatedLabel: 'Полезные смежные разделы путеводителя:',
    relatedLinks: [
      { href: '/articles/residency-permit', label: 'Правила ВНЖ (İkamet) 2026' },
      { href: '/articles/currency-exchange-and-payments', label: 'Валюта, банки и переводы' },
      { href: '/articles/climate-and-seasons', label: 'Климат, зима и сырость' },
      { href: '/articles/useful-contacts', label: 'Госпорталы e-Devlet и e-İkamet' },
    ],

    faqTitle: 'Частые вопросы о недвижимости и долгосрочной аренде (FAQ)',
    disclaimerTitle: 'Информационно-аналитический характер',
    disclaimerBody:
      'Ценовые вилки и расчёты носят справочный аналитический характер на 2026 год. Перед подписанием договора купли-продажи (или аренды) обязательно привлекайте независимого лицензированного турецкого адвоката (Avukat) и сверяйте квоты махалле на официальном сайте goc.gov.tr.',
  },
  en: {
    calcEyebrow: 'SCENARIO & COST CALCULATOR • 2026',
    calcTitle: 'Real Upfront Cash Needed: Buying (TAPU) vs. Long-Term Rent',
    calcSubtitle:
      'Switch between property purchase and 12-month leasing to calculate mandatory 4% title tax, appraisal fees, notary deposits, and $200k residency eligibility.',
    tabBuy: 'Buying Property (TAPU & İkamet)',
    tabRent: 'Long-Term Renting (1–12 Months)',

    buyPriceLabel: 'Property Price in EUR (€)',
    buyAgencyToggle: 'Via licensed agency (+2% fee + 20% VAT)',
    buyPresetsLabel: 'Quick scenarios:',
    usdApproxLabel: 'Approx. USD equivalent (~1.08):',
    tapuTaxLabel: 'Title Deed Transfer Tax (Tapu Harcı 4%):',
    ekspertizFixedLabel: 'SPK Appraisal + Sworn Translator + DASK + Registry:',
    agencyFeeBuyLabel: 'Agency commission (up to 2% + 20% VAT):',
    totalBuyCashLabel: 'Estimated Total Closing Budget:',
    ikametStatusLabel: 'Residency / Citizenship Threshold Check:',
    ikametFail:
      'Below $200,000 USD — does NOT qualify for Property Ownership Residency (Taşınmaz İkamet).',
    ikametPass:
      '$200,000+ USD — meets the Property Residency threshold (provided residential konut status & open mahalle <20%).',
    citizenshipPass:
      '$400,000+ USD — qualifies for both Property Residency and Turkish Citizenship by Investment (3-year resale lock).',

    rentMonthlyLabel: 'Monthly Rent (€ / month)',
    rentDepositLabel: 'Security Deposit:',
    rentOneMonth: '1 month',
    rentTwoMonths: '2 months (common for furnished)',
    rentAgencyToggle: 'Via agency (1 month + 20% VAT)',
    rentFirstMonth: 'First month’s rent:',
    rentSecurityDeposit: 'Refundable security deposit:',
    rentAgencyCommission: 'Agency commission (+20% VAT):',
    rentNotaryUtilities: 'Notarized lease + water/electric utility deposits:',
    rentTotalMoveIn: 'Estimated Cash Required on Move-In Day:',
    rentAidatHint:
      'Monthly utilities (electricity/water) and HOA Aidat (€15–€350/mo depending on pool/complex) are billed separately every month.',

    distEyebrow: 'MARKET GEOGRAPHY FROM DATÇA TO KAŞ',
    distTitle: '6 Key Coastal Hubs for Living, Wintering & Investing',
    distSubtitle:
      'Compare realistic 2026 purchase prices, long-term rents, winter livability, and foreign quota notes.',
    goalFilters: [
      { id: 'all', label: 'All 6 Hubs' },
      { id: 'year_round', label: 'Year-Round Living' },
      { id: 'wintering', label: 'Wintering 3–6 Mo' },
      { id: 'investment', label: 'Capital Growth' },
      { id: 'villa_premium', label: 'Luxury Villas' },
    ],
    buyLabel: 'Purchase benchmark',
    rentLabel: 'Long-term rent',
    aidatLabel: 'Aidat / mo',
    winterLabel: 'Winter reality:',
    mahalleLabel: 'İkamet / quota note:',
    prosLabel: 'Pros:',
    consLabel: 'Trade-offs:',

    lawsEyebrow: 'WHAT CHANGED IN TURKISH PROPERTY LAW BY 2026',
    lawsTitle: '4 Critical Laws That Break Outdated 2020–2021 Advice',
    lawsSubtitle:
      'Verify these rules before paying any reservation deposit — Law 7464 and the $200k threshold reshaped coastal returns.',

    checkEyebrow: 'PRE-DEPOSIT DUE DILIGENCE',
    checkTitle: '6-Step Legal Safety Checklist Before Paying Any Deposit',
    checkSubtitle:
      'Tick off items as your independent lawyer verifies the title deed, occupancy certificate, and boundaries.',
    progressLabel: 'Verified:',
    resetLabel: 'Reset',

    searchEyebrow: 'INDEPENDENT RESEARCH — NO LEAD FORMS OR FAKE AGENTS',
    searchTitle: 'Where to Search Listings & Check Land Cadastre Yourself',
    searchSubtitle:
      'This hub stays strictly analytical with zero lead harvesting — inspect original Turkish portals and state land registries directly.',
    visitBtn: 'Open resource',
    hotelsBtn: 'Need a 5–21 day holiday stay? → Hotels & Villas',
    relatedLabel: 'Related Coastal Guides:',
    relatedLinks: [
      { href: '/articles/residency-permit', label: '2026 Residency (İkamet) Rules' },
      { href: '/articles/currency-exchange-and-payments', label: 'Currency, Banks & Transfers' },
      { href: '/articles/climate-and-seasons', label: 'Winter Weather & Heating' },
      { href: '/articles/useful-contacts', label: 'e-Devlet & e-İkamet Portals' },
    ],

    faqTitle: 'Property Buying & Long-Term Renting FAQ (2026)',
    disclaimerTitle: 'Informational & Analytical Notice',
    disclaimerBody:
      'Price bands and cost calculations serve purely as 2026 informational benchmarks. Always retain an independent licensed Turkish attorney (Avukat) and verify closed mahalle codes directly on goc.gov.tr before transferring funds.',
  },
  de: {
    calcEyebrow: 'SZENARIO & NEBENKOSTEN-RECHNER • 2026',
    calcTitle: 'Echter Kapitalbedarf: Immobilienkauf (TAPU) vs. Langzeitmiete',
    calcSubtitle:
      'Wechseln Sie zwischen Kauf und Jahresmiete. Der Rechner zeigt 4 % Grunderwerbsteuer, Gutachterkosten, Einzugskautionen sowie die 200.000-USD-İkamet-Grenze.',
    tabBuy: 'Kauf (TAPU, İkamet & Steuern)',
    tabRent: 'Langzeitmiete (1–12 Monate)',

    buyPriceLabel: 'Kaufpreis in EUR (€)',
    buyAgencyToggle: 'Über lizenzierten Makler (+2 % Provision + 20 % MwSt.)',
    buyPresetsLabel: 'Schnellwahl:',
    usdApproxLabel: 'Ca.-Gegenwert in USD (~1,08):',
    tapuTaxLabel: 'Grunderwerbsteuer (Tapu Harcı 4 %):',
    ekspertizFixedLabel: 'SPK-Gutachten + Übersetzer + DASK + Gebühren:',
    agencyFeeBuyLabel: 'Maklerprovision (bis 2 % + 20 % MwSt.):',
    totalBuyCashLabel: 'Gesamter Kapitalbedarf inkl. Nebenkosten:',
    ikametStatusLabel: 'Prüfung İkamet / Staatsbürgerschaft:',
    ikametFail:
      'Unter 200.000 USD — berechtigt NICHT zur Eigentums-Aufenthaltserlaubnis (Taşınmaz İkamet).',
    ikametPass:
      'Ab 200.000 USD — erfüllt die Schwelle für Eigentums-İkamet (sofern Status Konut & offene Mahalle <20 %).',
    citizenshipPass:
      'Ab 400.000 USD — erfüllt sowohl Eigentums-İkamet als auch das Einbürgerungsprogramm (3 Jahre Haltefrist).',

    rentMonthlyLabel: 'Monatliche Kaltmiete (€ / Monat)',
    rentDepositLabel: 'Mietkaution:',
    rentOneMonth: '1 Monatsmiete',
    rentTwoMonths: '2 Monatsmieten (möbliert üblich)',
    rentAgencyToggle: 'Über Makler (1 Miete + 20 % MwSt.)',
    rentFirstMonth: '1. Monatsmiete:',
    rentSecurityDeposit: 'Rückzahlbare Kaution:',
    rentAgencyCommission: 'Maklercourtage (+20 % MwSt.):',
    rentNotaryUtilities: 'Notar-Mietvertrag + Strom-/Wasser-Kautionen:',
    rentTotalMoveIn: 'Benötigtes Startkapital am Einzugstag:',
    rentAidatHint:
      'Verbrauch (Strom/Wasser) sowie monatliches Hausgeld (Aidat 15–350 € je nach Pool/Anlage) kommen monatlich hinzu.',

    distEyebrow: 'STANDORTANALYSE VON DATÇA BIS KAŞ',
    distTitle: '6 Küstenregionen für Ganzjahresleben, Überwintern & Investment',
    distSubtitle:
      'Vergleichen Sie reale Kauf- und Mietspannen 2026, Wintertauglichkeit und Quotenstatus.',
    goalFilters: [
      { id: 'all', label: 'Alle 6 Lagen' },
      { id: 'year_round', label: 'Ganzjährig' },
      { id: 'wintering', label: 'Überwintern' },
      { id: 'investment', label: 'Wertzuwachs' },
      { id: 'villa_premium', label: 'Premium-Villen' },
    ],
    buyLabel: 'Kaufpreis-Spanne',
    rentLabel: 'Langzeitmiete',
    aidatLabel: 'Aidat / Mon.',
    winterLabel: 'Winter-Realität:',
    mahalleLabel: 'İkamet / Quote:',
    prosLabel: 'Vorteile:',
    consLabel: 'Nachteile:',

    lawsEyebrow: 'RECHTSLAGE 2026 IN DER TÜRKEI',
    lawsTitle: '4 entscheidende Gesetze gegen veraltete Tipps von 2020–2021',
    lawsSubtitle:
      'Prüfen Sie diese Regeln vor jeder Anzahlung — Gesetz Nr. 7464 und die 200k-Grenze haben den Markt verändert.',

    checkEyebrow: 'PRÜFLISTE VOR ANZAHLUNG',
    checkTitle: '6-Punkte-Checkliste zur rechtlichen Sicherheit (Due Diligence)',
    checkSubtitle:
      'Haken Sie jeden Punkt bei der Prüfung von Grundbuch, İskan und Grundstücksgrenzen ab.',
    progressLabel: 'Geprüft:',
    resetLabel: 'Zurücksetzen',

    searchEyebrow: 'EIGENSTÄNDIGE RECHERCHE OHNE MAKLER-SPAM',
    searchTitle: 'Originale Suchportale & amtliches Grundbuchkataster',
    searchSubtitle:
      'Unser Hub sammelt bewusst keine Leads — nutzen Sie diese türkischen Portale und Staatsregister direkt.',
    visitBtn: 'Portal öffnen',
    hotelsBtn: 'Nur 1–3 Wochen Urlaub? → Hotels & Ferienvillen',
    relatedLabel: 'Passende Ratgeber:',
    relatedLinks: [
      { href: '/articles/residency-permit', label: 'İkamet-Regeln 2026' },
      { href: '/articles/currency-exchange-and-payments', label: 'Währung, Banken & Überweisungen' },
      { href: '/articles/climate-and-seasons', label: 'Winterklima & Heizen' },
      { href: '/articles/useful-contacts', label: 'e-Devlet & Behördenportale' },
    ],

    faqTitle: 'Häufige Fragen zu Immobilienkauf & Langzeitmiete (FAQ)',
    disclaimerTitle: 'Analytischer Hinweis ohne Rechtsberatung',
    disclaimerBody:
      'Alle Preisspannen und Steuerrechnungen dienen der Orientierung 2026. Ziehen Sie vor Verträgen stets einen unabhängigen türkischen Rechtsanwalt (Avukat) hinzu und prüfen Sie Mahalle-Listen unter goc.gov.tr.',
  },
  tr: {
    calcEyebrow: 'SENARYO VE MASRAF HESAPLAYICI • 2026',
    calcTitle: 'Gerçek Başlangıç Bütçesi: Ev Satın Alma (TAPU) vs. Uzun Dönem Kiralama',
    calcSubtitle:
      'Satın alma ve 12 aylık kiralama arasında geçiş yapın: %4 Tapu Harcı, ekspertiz, noter, depozito ve yabancı alıcılar için $200.000 ikamet eşiğini görün.',
    tabBuy: 'Satın Alma (TAPU, Harç ve İkamet)',
    tabRent: 'Uzun Dönem Kiralama (1–12 Ay)',

    buyPriceLabel: 'Konut Fiyatı EUR (€)',
    buyAgencyToggle: 'Yetkili emlak ofisi ile (+%2 komisyon + %20 KDV)',
    buyPresetsLabel: 'Hızlı senaryolar:',
    usdApproxLabel: 'Yaklaşık USD karşılığı (~1,08):',
    tapuTaxLabel: 'Tapu Harcı (%4 toplam resmi harç):',
    ekspertizFixedLabel: 'SPK Ekspertiz + Tercüman + DASK + Döner Sermaye:',
    agencyFeeBuyLabel: 'Emlak komisyonu (en fazla %2 + %20 KDV):',
    totalBuyCashLabel: 'Masraflar Dahil Tahmini Toplam Bütçe:',
    ikametStatusLabel: 'Yabancı Alıcı İçin İkamet / Vatandaşlık Durumu:',
    ikametFail:
      '$200.000 USD altında — yabancı alıcıya taşınmaz üzerinden İkamet İzni hakkı VERMEZ.',
    ikametPass:
      '$200.000+ USD — konut niteliği ve açık mahalle (<%20) şartıyla yabancı ikamet eşiğini geçer.',
    citizenshipPass:
      '$400.000+ USD — 3 yıl satmama şerhiyle Yatırım Yoluyla Vatandaşlık sınırını da karşılar.',

    rentMonthlyLabel: 'Aylık Kira Bedeli (€ / ay)',
    rentDepositLabel: 'Depozito:',
    rentOneMonth: '1 kira',
    rentTwoMonths: '2 kira (eşyalıda yaygın)',
    rentAgencyToggle: 'Emlak ofisi ile (1 kira + %20 KDV)',
    rentFirstMonth: 'İlk ay kirası:',
    rentSecurityDeposit: 'İadeli güvence depozitosu:',
    rentAgencyCommission: 'Emlak komisyonu (+%20 KDV):',
    rentNotaryUtilities: 'Noter sözleşmesi + elektrik/su abonelik depozitoları:',
    rentTotalMoveIn: 'Taşınma Günü Gereken Toplam Tutar:',
    rentAidatHint:
      'Elektrik/su faturaları ile havuzlu site aidatları (bölgeye göre €15–€350/ay) kiradan ayrı olarak her ay ödenir.',

    distEyebrow: 'DATÇA’DAN KAŞ’A BÖLGESEL PİYASA',
    distTitle: 'Yaşam, Kışlama ve Yatırım İçin 6 Temel Bölge',
    distSubtitle:
      '2026 satın alma ve uzun dönem kiralama aralıklarını, kış koşullarını ve mahalle kotası notlarını karşılaştırın.',
    goalFilters: [
      { id: 'all', label: 'Tüm 6 Bölge' },
      { id: 'year_round', label: '12 Ay Yaşam' },
      { id: 'wintering', label: 'Kışlama' },
      { id: 'investment', label: 'Değer Artışı' },
      { id: 'villa_premium', label: 'Lüks Villalar' },
    ],
    buyLabel: 'Satış fiyat bandı',
    rentLabel: 'Uzun dönem kira',
    aidatLabel: 'Aylık aidat',
    winterLabel: 'Kış koşulları:',
    mahalleLabel: 'İkamet / kota notu:',
    prosLabel: 'Avantajlar:',
    consLabel: 'Dikkat:',

    lawsEyebrow: '2026 YILINDA GEÇERLİ 4 TEMEL YASA',
    lawsTitle: 'Kapora Öncesi Bilinmesi Gereken 4 Kritik Yasal Kural',
    lawsSubtitle:
      '7464 sayılı kanun ve $200k yabancı ikamet şartı piyasa kurallarını kökten değiştirmiştir.',

    checkEyebrow: 'KAPORA ÖNCESİ HUKUKİ KONTROL',
    checkTitle: '6 Adımlı Güvenli İşlem Kontrol Listesi (Due Diligence)',
    checkSubtitle:
      'İskan, tapu şerhi (takiyidat) ve ada/parsel kontrollerini yaptıkça maddeleri işaretleyin.',
    progressLabel: 'Kontrol edilen:',
    resetLabel: 'Sıfırla',

    searchEyebrow: 'BAĞIMSIZ ARAŞTIRMA — ARACISIZ ANALİTİK REHBER',
    searchTitle: 'İlan Aramaları ve Resmî TKGM Parsel Sorgulama Adresleri',
    searchSubtitle:
      'Bu sayfada form veya aracılık komisyonu toplanmaz; doğrudan ana portalları ve tapu haritasını kullanabilirsiniz.',
    visitBtn: 'Siteyi aç',
    hotelsBtn: 'Kısa süreli tatil mi planlıyorsunuz? → Oteller ve Villalar',
    relatedLabel: 'İlgili Planlama Rehberleri:',
    relatedLinks: [
      { href: '/articles/residency-permit', label: '2026 İkamet İzni Kuralları' },
      { href: '/articles/currency-exchange-and-payments', label: 'Döviz ve Banka Hesapları' },
      { href: '/articles/climate-and-seasons', label: 'İklim ve Kış Rehberi' },
      { href: '/articles/useful-contacts', label: 'e-Devlet ve Resmî Bağlantılar' },
    ],

    faqTitle: 'Gayrimenkul ve Uzun Dönem Kiralama SSS (2026)',
    disclaimerTitle: 'Bilgilendirme Notu',
    disclaimerBody:
      'Fiyat bantları ve vergi hesaplamaları 2026 yılı bilgilendirme amaçlıdır. Tapu veya kira sözleşmesi imzalamadan önce bağımsız bir avukatla inceleme yapın ve yabancı ikametinde goc.gov.tr listesini kontrol edin.',
  },
};

export default function RealEstateClient({ locale }: { locale?: string }) {
  const activeLocale = resolveRealEstateLocale(locale);
  const t = UI_COPY[activeLocale];

  const [mode, setMode] = useState<RealEstateMode>('buy');

  // Buy calculator state
  const [buyPriceEur, setBuyPriceEur] = useState<number>(210000);
  const [buyWithAgency, setBuyWithAgency] = useState<boolean>(true);

  // Rent calculator state
  const [rentMonthlyEur, setRentMonthlyEur] = useState<number>(800);
  const [rentDepositsCount, setRentDepositsCount] = useState<1 | 2>(1);
  const [rentWithAgency, setRentWithAgency] = useState<boolean>(true);

  // District filter, checklist & FAQ state
  const [goalFilter, setGoalFilter] = useState<DistrictGoalFilter>('all');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [openFaq, setOpenFaq] = useState<string>(REAL_ESTATE_FAQS[0].id);

  // Buy calculations
  const safeBuyEur = Number.isFinite(buyPriceEur) && buyPriceEur > 0 ? buyPriceEur : 0;
  const buyUsdApprox = Math.round(safeBuyEur * EUR_TO_USD);
  const tapuTaxEur = Math.round(safeBuyEur * 0.04);
  const fixedBuyCostsEur = 1800; // Ekspertiz + sworn translator + DASK + Tapu Döner Sermaye avg
  const agencyBuyEur = buyWithAgency ? Math.round(safeBuyEur * 0.02 * 1.2) : 0;
  const totalBuyBudgetEur = safeBuyEur + tapuTaxEur + fixedBuyCostsEur + agencyBuyEur;

  // Rent calculations
  const safeRentEur = Number.isFinite(rentMonthlyEur) && rentMonthlyEur > 0 ? rentMonthlyEur : 0;
  const rentDepositTotalEur = safeRentEur * rentDepositsCount;
  const rentAgencyEur = rentWithAgency ? Math.round(safeRentEur * 1.2) : 0;
  const rentNotaryAndUtilsEur = 260;
  const totalRentMoveInEur =
    safeRentEur + rentDepositTotalEur + rentAgencyEur + rentNotaryAndUtilsEur;

  const filteredDistricts = useMemo(
    () =>
      goalFilter === 'all'
        ? REAL_ESTATE_DISTRICTS
        : REAL_ESTATE_DISTRICTS.filter((d) => d.goals.includes(goalFilter)),
    [goalFilter]
  );

  const toggleCheck = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = DUE_DILIGENCE_CHECKLIST.filter((c) => checkedItems[c.id]).length;
  const totalChecks = DUE_DILIGENCE_CHECKLIST.length;
  const progressPct = Math.round((completedCount / totalChecks) * 100);

  const lawToneClasses = (tone: 'emerald' | 'amber' | 'rose' | 'cyan') => {
    switch (tone) {
      case 'rose':
        return {
          border: 'border-rose-200 bg-rose-50/30',
          badge: 'bg-rose-100 text-rose-800 border-rose-200',
          box: 'bg-rose-50 border-rose-200 text-rose-950',
        };
      case 'emerald':
        return {
          border: 'border-emerald-200 bg-emerald-50/30',
          badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          box: 'bg-emerald-50 border-emerald-200 text-emerald-950',
        };
      case 'amber':
        return {
          border: 'border-amber-200 bg-amber-50/30',
          badge: 'bg-amber-100 text-amber-800 border-amber-200',
          box: 'bg-amber-50 border-amber-200 text-amber-950',
        };
      default:
        return {
          border: 'border-cyan-200 bg-cyan-50/30',
          badge: 'bg-cyan-100 text-cyan-800 border-cyan-200',
          box: 'bg-cyan-50 border-cyan-200 text-cyan-950',
        };
    }
  };

  const formatEur = (val: number) => `€${val.toLocaleString('en-US')}`;
  const formatUsd = (val: number) => `$${val.toLocaleString('en-US')}`;

  return (
    <div className="space-y-12 md:space-y-16">
      {/* SECTION 1: Scenario Switcher + Real Cost Calculator */}
      <section
        id="scenario-and-calculator"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
      >
        <div className="max-w-3xl mb-6">
          <div className="flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaCalculator size={12} />
            <span>{t.calcEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.calcTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.calcSubtitle}
          </p>
        </div>

        {/* Mode Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-7">
          <button
            type="button"
            onClick={() => setMode('buy')}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold border transition-all ${
              mode === 'buy'
                ? 'bg-cyan-600 text-white border-cyan-600 shadow-md'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-cyan-400 hover:bg-white'
            }`}
          >
            <FaHome size={13} className={mode === 'buy' ? 'text-white' : 'text-slate-400'} />
            <span>{t.tabBuy}</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('rent')}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold border transition-all ${
              mode === 'rent'
                ? 'bg-cyan-600 text-white border-cyan-600 shadow-md'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-cyan-400 hover:bg-white'
            }`}
          >
            <FaKey size={13} className={mode === 'rent' ? 'text-white' : 'text-slate-400'} />
            <span>{t.tabRent}</span>
          </button>
        </div>

        {mode === 'buy' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Inputs */}
            <div className="lg:col-span-6 rounded-2xl bg-slate-50 border border-slate-200 p-5 md:p-6 space-y-5">
              <div>
                <label
                  htmlFor="buy-price-input"
                  className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2"
                >
                  {t.buyPriceLabel}
                </label>
                <input
                  id="buy-price-input"
                  type="number"
                  min={40000}
                  max={3000000}
                  step={5000}
                  value={buyPriceEur}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    setBuyPriceEur(Number.isFinite(next) && next >= 0 ? next : 0);
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-lg font-extrabold text-slate-900 focus:border-cyan-600 focus:outline-none"
                />
                <input
                  type="range"
                  min={80000}
                  max={700000}
                  step={10000}
                  value={Math.min(Math.max(safeBuyEur, 80000), 700000)}
                  onChange={(e) => setBuyPriceEur(Number(e.target.value))}
                  className="w-full mt-3 accent-cyan-700 cursor-pointer"
                />
              </div>

              <div>
                <span className="block text-[11px] font-bold text-slate-500 mb-2">
                  {t.buyPresetsLabel}
                </span>
                <div className="flex flex-wrap gap-2">
                  {[120000, 210000, 300000, 420000].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setBuyPriceEur(preset)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-extrabold border transition-colors ${
                        safeBuyEur === preset
                          ? 'bg-cyan-700 text-white border-cyan-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-400'
                      }`}
                    >
                      {formatEur(preset)}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-3 cursor-pointer pt-2 border-t border-slate-200">
                <input
                  type="checkbox"
                  checked={buyWithAgency}
                  onChange={(e) => setBuyWithAgency(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 accent-cyan-700"
                />
                <span className="text-xs sm:text-sm font-bold text-slate-800">
                  {t.buyAgencyToggle}
                </span>
              </label>
            </div>

            {/* Breakdown */}
            <div className="lg:col-span-6 rounded-2xl bg-gradient-to-br from-sky-50 via-white to-cyan-50 border border-sky-200/80 text-slate-900 p-5 md:p-6 flex flex-col justify-between space-y-4 shadow-sm">
              <div className="space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between gap-2 pb-2 border-b border-sky-200/80">
                  <span className="text-slate-600">{t.usdApproxLabel}</span>
                  <span className="font-extrabold text-cyan-700">{formatUsd(buyUsdApprox)}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-600">{t.tapuTaxLabel}</span>
                  <span className="font-bold text-slate-900">{formatEur(tapuTaxEur)}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-600">{t.ekspertizFixedLabel}</span>
                  <span className="font-bold text-slate-900">~{formatEur(fixedBuyCostsEur)}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-600">{t.agencyFeeBuyLabel}</span>
                  <span className="font-bold text-slate-900">{formatEur(agencyBuyEur)}</span>
                </div>
                <div className="flex justify-between gap-2 pt-3 border-t border-sky-200/80 text-base font-extrabold">
                  <span className="text-slate-900">{t.totalBuyCashLabel}</span>
                  <span className="text-amber-600">{formatEur(totalBuyBudgetEur)}</span>
                </div>
              </div>

              <div
                className={`rounded-xl p-3.5 text-xs leading-relaxed border ${
                  buyUsdApprox >= 400000
                    ? 'bg-cyan-50 border-cyan-300 text-cyan-900'
                    : buyUsdApprox >= 200000
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-rose-50 border-rose-300 text-rose-900'
                }`}
              >
                <span className="block font-extrabold uppercase tracking-wider text-[10px] mb-1">
                  {t.ikametStatusLabel}
                </span>
                {buyUsdApprox >= 400000
                  ? t.citizenshipPass
                  : buyUsdApprox >= 200000
                  ? t.ikametPass
                  : t.ikametFail}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Rent Inputs */}
            <div className="lg:col-span-6 rounded-2xl bg-slate-50 border border-slate-200 p-5 md:p-6 space-y-5">
              <div>
                <label
                  htmlFor="rent-price-input"
                  className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2"
                >
                  {t.rentMonthlyLabel}
                </label>
                <input
                  id="rent-price-input"
                  type="number"
                  min={250}
                  max={6000}
                  step={50}
                  value={rentMonthlyEur}
                  onChange={(e) => {
                    const next = Number(e.target.value);
                    setRentMonthlyEur(Number.isFinite(next) && next >= 0 ? next : 0);
                  }}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-lg font-extrabold text-slate-900 focus:border-cyan-600 focus:outline-none"
                />
                <div className="flex flex-wrap gap-2 mt-3">
                  {[550, 800, 1200, 1600].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setRentMonthlyEur(preset)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-extrabold border transition-colors ${
                        safeRentEur === preset
                          ? 'bg-cyan-700 text-white border-cyan-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-400'
                      }`}
                    >
                      {formatEur(preset)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">
                  {t.rentDepositLabel}
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setRentDepositsCount(1)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border ${
                      rentDepositsCount === 1
                        ? 'bg-cyan-600 text-white border-cyan-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {t.rentOneMonth}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRentDepositsCount(2)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border ${
                      rentDepositsCount === 2
                        ? 'bg-cyan-600 text-white border-cyan-600'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    {t.rentTwoMonths}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-3 cursor-pointer pt-2 border-t border-slate-200">
                <input
                  type="checkbox"
                  checked={rentWithAgency}
                  onChange={(e) => setRentWithAgency(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 accent-cyan-700"
                />
                <span className="text-xs sm:text-sm font-bold text-slate-800">
                  {t.rentAgencyToggle}
                </span>
              </label>
            </div>

            {/* Rent Breakdown */}
            <div className="lg:col-span-6 rounded-2xl bg-gradient-to-br from-sky-50 via-white to-cyan-50 border border-sky-200/80 text-slate-900 p-5 md:p-6 flex flex-col justify-between space-y-4 shadow-sm">
              <div className="space-y-2.5 text-xs sm:text-sm">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-600">{t.rentFirstMonth}</span>
                  <span className="font-bold text-slate-900">{formatEur(safeRentEur)}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-600">{t.rentSecurityDeposit}</span>
                  <span className="font-bold text-slate-900">{formatEur(rentDepositTotalEur)}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-600">{t.rentAgencyCommission}</span>
                  <span className="font-bold text-slate-900">{formatEur(rentAgencyEur)}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-600">{t.rentNotaryUtilities}</span>
                  <span className="font-bold text-slate-900">~{formatEur(rentNotaryAndUtilsEur)}</span>
                </div>
                <div className="flex justify-between gap-2 pt-3 border-t border-sky-200/80 text-base font-extrabold">
                  <span className="text-slate-900">{t.rentTotalMoveIn}</span>
                  <span className="text-emerald-700">{formatEur(totalRentMoveInEur)}</span>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-xs text-slate-600 leading-relaxed">
                {t.rentAidatHint}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 2: 6 Coastal Districts Matrix */}
      <section id="districts-matrix" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
              <FaMapMarkerAlt size={12} />
              <span>{t.distEyebrow}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              {t.distTitle}
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              {t.distSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {t.goalFilters.map((filter) => {
              const active = goalFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setGoalFilter(filter.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                    active
                      ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-400'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredDistricts.map((dist) => (
            <div
              key={dist.id}
              className="rounded-3xl bg-white border border-slate-200 p-5 md:p-6 shadow-sm flex flex-col justify-between hover:border-cyan-300 transition-colors"
            >
              <div>
                <span className="block text-[11px] font-bold text-cyan-700 mb-1">
                  {dist.subAreas[activeLocale]}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 mb-3">
                  {dist.name[activeLocale]}
                </h3>

                <div className="grid grid-cols-1 gap-2 rounded-2xl bg-slate-50 border border-slate-200 p-3.5 mb-4 text-xs">
                  <div>
                    <span className="font-bold text-slate-500">{t.buyLabel}: </span>
                    <span className="font-extrabold text-slate-900">
                      {dist.buyPriceRangeEur[activeLocale]}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500">{t.rentLabel}: </span>
                    <span className="font-extrabold text-emerald-700">
                      {dist.rentMonthlyEur[activeLocale]}
                    </span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-500">{t.aidatLabel}: </span>
                    <span className="font-bold text-slate-800">
                      {dist.aidatRangeEur[activeLocale]}
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-700 leading-relaxed mb-4">
                  <p className="flex items-start gap-2">
                    <FaSnowflake size={12} className="text-sky-500 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-slate-900">{t.winterLabel} </strong>
                      {dist.winterCharacter[activeLocale]}
                    </span>
                  </p>
                  <p>
                    <strong className="text-slate-900">{t.mahalleLabel} </strong>
                    {dist.mahalleNote[activeLocale]}
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-100 text-xs leading-relaxed">
                <p className="text-emerald-900 bg-emerald-50/70 border border-emerald-200/70 rounded-xl px-3 py-2">
                  <span className="font-extrabold">{t.prosLabel} </span>
                  {dist.pros[activeLocale]}
                </p>
                <p className="text-amber-950 bg-amber-50/70 border border-amber-200/70 rounded-xl px-3 py-2">
                  <span className="font-extrabold">{t.consLabel} </span>
                  {dist.cons[activeLocale]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: 4 Laws of 2026 */}
      <section id="laws-2026" className="scroll-mt-24 space-y-6">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-rose-600 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaBalanceScale size={12} />
            <span>{t.lawsEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.lawsTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.lawsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROPERTY_LAWS_2026.map((law) => {
            const cls = lawToneClasses(law.tone);
            return (
              <div
                key={law.id}
                className={`rounded-3xl bg-white border p-6 shadow-sm flex flex-col justify-between ${cls.border}`}
              >
                <div>
                  <span
                    className={`inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border mb-3 ${cls.badge}`}
                  >
                    {law.badge[activeLocale]}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2 leading-snug">
                    {law.title[activeLocale]}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed mb-4">
                    {law.summary[activeLocale]}
                  </p>
                </div>

                <div className={`rounded-2xl border p-3.5 text-xs leading-relaxed ${cls.box}`}>
                  {law.criticalDetail[activeLocale]}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: Interactive Due Diligence Checklist */}
      <section
        id="due-diligence"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-emerald-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
              <FaShieldAlt size={12} />
              <span>{t.checkEyebrow}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              {t.checkTitle}
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              {t.checkSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3">
            <div>
              <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                {t.progressLabel}
              </span>
              <span className="text-lg font-extrabold text-slate-900">
                {completedCount} / {totalChecks} ({progressPct}%)
              </span>
            </div>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={() => setCheckedItems({})}
                className="text-xs font-bold text-rose-600 hover:underline ml-2"
              >
                {t.resetLabel}
              </button>
            )}
          </div>
        </div>

        <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden mb-6">
          <div
            className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {DUE_DILIGENCE_CHECKLIST.map((item) => {
            const checked = !!checkedItems[item.id];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCheck(item.id)}
                className={`text-left rounded-2xl border p-4 transition-all flex items-start gap-3.5 ${
                  checked
                    ? 'bg-emerald-50/70 border-emerald-300'
                    : 'bg-slate-50/70 border-slate-200 hover:border-cyan-300 hover:bg-white'
                }`}
              >
                <span
                  className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-colors ${
                    checked
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-white border-slate-300 text-transparent'
                  }`}
                >
                  <FaCheck size={10} />
                </span>
                <div>
                  <h3
                    className={`text-sm font-extrabold mb-1 ${
                      checked ? 'text-emerald-950 line-through' : 'text-slate-900'
                    }`}
                  >
                    {item.title[activeLocale]}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.detail[activeLocale]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 5: Independent Search Portals + Short-term Hotels Redirect */}
      <section className="rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 text-slate-900 p-6 md:p-8 space-y-6 shadow-sm">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaSearch size={12} />
            <span>{t.searchEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.searchTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.searchSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SEARCH_CHANNELS.map((ch) => (
            <div
              key={ch.id}
              className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-between shadow-sm"
            >
              <div>
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-amber-700 mb-1.5">
                  {ch.badge[activeLocale]}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 mb-2">{ch.name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {ch.description[activeLocale]}
                </p>
              </div>

              <div className="space-y-3">
                <p className="text-[11px] text-cyan-900 bg-sky-50 border border-sky-100 rounded-lg px-2.5 py-2 leading-relaxed">
                  {ch.tip[activeLocale]}
                </p>
                {ch.url ? (
                  <a
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-700 hover:text-cyan-900"
                  >
                    <span>{t.visitBtn}</span>
                    <FaExternalLinkAlt size={10} />
                  </a>
                ) : (
                  <Link
                    href={`/${activeLocale}/services/hotels`}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 hover:text-emerald-900"
                  >
                    <FaHotel size={11} />
                    <span>{t.hotelsBtn}</span>
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-5 border-t border-sky-200/70">
          <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
            {t.relatedLabel}
          </span>
          <div className="flex flex-wrap gap-2">
            {t.relatedLinks.map((item) => (
              <Link
                key={item.href}
                href={`/${activeLocale}${item.href}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-cyan-600 text-xs font-bold text-slate-700 hover:text-white border border-slate-200 hover:border-cyan-600 transition-colors"
              >
                <span>{item.label}</span>
                <FaArrowRight size={10} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LeadRequestForm locale={activeLocale} category="real_estate" defaultResort="dalaman" />

      {/* SECTION 6: FAQ Accordion + Disclaimer */}
      <section
        id="real-estate-faq"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
      >
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
          {t.faqTitle}
        </h2>

        <div className="space-y-3 mb-6">
          {REAL_ESTATE_FAQS.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-slate-200 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? '' : faq.id)}
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 bg-slate-50/70 hover:bg-slate-100/80 transition-colors"
                >
                  <span className="text-sm md:text-base font-extrabold text-slate-900">
                    {faq.question[activeLocale]}
                  </span>
                  <FaChevronDown
                    size={12}
                    className={`shrink-0 text-slate-500 transition-transform ${
                      isOpen ? 'rotate-180 text-cyan-700' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 py-4 bg-white text-sm text-slate-700 leading-relaxed border-t border-slate-100">
                    {faq.answer[activeLocale]}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-slate-100 border border-slate-200 p-4 flex items-start gap-3">
          <FaInfoCircle className="text-slate-500 shrink-0 mt-0.5" size={16} />
          <div>
            <span className="block text-xs font-extrabold text-slate-900 mb-0.5">
              {t.disclaimerTitle}
            </span>
            <p className="text-xs text-slate-600 leading-relaxed">{t.disclaimerBody}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
