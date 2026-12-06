"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaAnchor,
  FaArrowRight,
  FaCalculator,
  FaCheckCircle,
  FaChevronDown,
  FaCompass,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGraduationCap,
  FaHandshake,
  FaInfoCircle,
  FaMapMarkerAlt,
  FaRoute,
  FaShip,
  FaUsers,
  FaWallet,
} from 'react-icons/fa';
import {
  BOOKING_PLATFORMS,
  CHARTER_FORMATS,
  EMBARKATION_PORTS,
  HIDDEN_COSTS_2026,
  YACHT_RENTAL_FAQS,
  resolveYachtRentalLocale,
  type CharterFormatId,
  type LocaleCode,
  type SeasonTierId,
} from '@/lib/yacht-rental-hub';
import { SITE_CONFIG } from '@/lib/site-config';
import { AFFILIATE_LINK_REL, getYachtPlatformUrl } from '@/lib/affiliates';

interface YachtRentalUiCopy {
  fmtEyebrow: string;
  fmtTitle: string;
  fmtSubtitle: string;
  durationLbl: string;
  guestsLbl: string;
  crewLbl: string;
  includedLbl: string;
  extraLbl: string;
  bestForLbl: string;
  calcThisBtn: string;

  calcEyebrow: string;
  calcTitle: string;
  calcSubtitle: string;
  formatSelectLbl: string;
  seasonSelectLbl: string;
  seasons: { id: SeasonTierId; label: string }[];
  guestsCountLbl: string;
  catamaranToggle: string;
  skipperToggle: string;
  guletMealsToggle: string;
  baseCharterLine: string;
  extrasLine: string;
  skipperLine: string;
  totalBoatLine: string;
  perPersonLabel: string;
  perPersonSub: string;
  depositNoteBareboat: string;
  depositNoteCrewed: string;

  costsEyebrow: string;
  costsTitle: string;
  costsSubtitle: string;

  portsEyebrow: string;
  portsTitle: string;
  portsSubtitle: string;
  portBestLbl: string;

  platEyebrow: string;
  platTitle: string;
  platSubtitle: string;
  openPlatformBtn: string;

  partnerBadge: string;
  partnerTitle: string;
  partnerBody: string;
  partnerEmailBtn: string;
  partnerEmailSubject: string;
  partnerCatalogBtn: string;
  featuredEyebrow: string;
  featuredTitle: string;
  featuredDesc: string;
  featuredPrice: string;
  featuredPartnerBtn: string;
  featuredTourBtn: string;
  featuredGuideBtn: string;

  bridgeEyebrow: string;
  bridgeTitle: string;
  bridgeSubtitle: string;
  bridgeCards: { href: string; badge: string; title: string; desc: string }[];

  faqTitle: string;
  disclaimerText: string;
}

const UI_COPY: Record<LocaleCode, YachtRentalUiCopy> = {
  ru: {
    fmtEyebrow: 'С ЧЕГО НАЧАТЬ ВЫБОР ЛОДКИ',
    fmtTitle: '3 разных формата аренды яхт в Даламане (Гёджек, Фетхие, Мармарис)',
    fmtSubtitle:
      '«Аренда яхты» в Турции означает совершенно разные по цене и быту сценарии. Выберите ваш формат ниже, чтобы сразу посчитать смету на компанию.',
    durationLbl: 'Длительность',
    guestsLbl: 'Вместимость',
    crewLbl: 'Экипаж и права:',
    includedLbl: 'Что включено:',
    extraLbl: 'Что сверху:',
    bestForLbl: 'Кому идеально:',
    calcThisBtn: 'Посчитать смету на этот формат ↓',

    calcEyebrow: 'КАЛЬКУЛЯТОР СТОИМОСТИ НА ЧЕЛОВЕКА • 2026',
    calcTitle: 'Сколько реально стоит день или неделя на яхте на вашу компанию',
    calcSubtitle:
      'Учитываем сезонность Муглы, обязательный Transitlog, уборку, питание (APA/Full Board на гулете) и наёмного шкипера — чтобы не было сюрпризов при посадке.',
    formatSelectLbl: '1. Формат чартера:',
    seasonSelectLbl: '2. Сезон поездки:',
    seasons: [
      { id: 'low', label: 'Весна / Поздняя осень (апр–май, окт)' },
      { id: 'mid', label: 'Бархатный сезон (июнь и сентябрь)' },
      { id: 'peak', label: 'Высокий пик (июль — август)' },
    ],
    guestsCountLbl: '3. Сколько человек в компании (делим счёт поровну):',
    catamaranToggle: 'Катамаран / люкс-уровень вместо стандартного однокорпусника (+45%)',
    skipperToggle: 'Добавить наёмного шкипера (€200/день, если нет прав IYT/RYA)',
    guletMealsToggle: 'Включить Full Board питание от шеф-повара (~€65/чел./день)',
    baseCharterLine: 'Базовая аренда судна:',
    extrasLine: 'Обязательные сборы (Transitlog + уборка / топливо или питание):',
    skipperLine: 'Работа наёмного шкипера (7 дн.):',
    totalBoatLine: 'Итого бюджет за весь выход / неделю:',
    perPersonLabel: 'Получается на 1 человека:',
    perPersonSub: 'при делении на выбранное число гостей',
    depositNoteBareboat:
      'Дополнительно на базе блокируется возвратный депозит ~€2 500–€3 500 (на карте) + дизель по факту и стоянки в платных маринах.',
    depositNoteCrewed:
      'Страховой депозит за корпус не требуется (ответственность на экипаже); дополнительно оставляют чаевые команде ~5–10%.',

    costsEyebrow: 'ФИНАНСОВАЯ ПРОЗРАЧНОСТЬ',
    costsTitle: '5 доплат, о которых часто забывают при бронировании',
    costsSubtitle:
      'Рекламная цена «за лодку» в агрегаторе почти никогда не совпадает с итоговым чеком — проверьте все 5 пунктов заранее.',

    portsEyebrow: 'ОТКУДА СТАРТОВАТЬ',
    portsTitle: '4 главных порта посадки и сколько ехать от аэропорта Даламан (DLM)',
    portsSubtitle:
      'Если прилетаете в DLM, дорога до причала в Гёджеке занимает всего 20 минут.',
    portBestLbl: 'Лучше всего для:',

    platEyebrow: 'ГДЕ ИСКАТЬ И БРОНИРОВАТЬ',
    platTitle: '3 проверенные площадки + прямой слот для владельцев флота',
    platSubtitle:
      'Никаких фейковых мессенджеров — переходите на официальные платформы с защитой платежей и отзывами.',
    openPlatformBtn: 'Смотреть лодки в Гёджеке / Мугле',

    partnerBadge: 'ПАРТНЁРСТВО С ЧАРТЕРНЫМИ ФЛОТАМИ',
    partnerTitle: 'Вы владелец гулета или чартерная база в Гёджеке / Фетхие / Мармарисе?',
    partnerBody:
      'Мы открываем этот раздел для прямых проверенных судовладельцев (без цепочки посредников). Можно разместить ваши лодки, реальные даты и прямую заявку на 4 языках.',
    partnerEmailBtn: 'Написать по партнёрству на email',
    partnerEmailSubject: 'Партнёрство по аренде яхт и гулет (dalaman.info)',
    partnerCatalogBtn: 'Локальные операторы и суда',
    featuredEyebrow: 'ФЕТХИЕ / ГЁДЖЕК • 24 МЕТРА',
    featuredTitle: 'Gulet Afilli (24 м): 5 кают (2 Master + 3 Double) до 10 гостей, рефит 2020',
    featuredDesc:
      'Частный деревянный гулет в Фетхие и Гёджеке: 15 реальных фотографий, полный экипаж с шеф-поваром, калькулятор на компанию и ориентиры сезона 2026 от €1 300/ночь.',
    featuredPrice: 'от €1 300 / ночь (ориентир 2026)',
    featuredPartnerBtn: 'Подробнее о Gulet Afilli →',
    featuredTourBtn: 'Недельный тур (7 ночей)',
    featuredGuideBtn: 'Гид по гулетам',

    bridgeEyebrow: 'ЧЕМ ОТЛИЧАЕТСЯ ОТ РАЗДЕЛА «ЯХТИНГ»',
    bridgeTitle: 'Нужна не просто аренда, а 3D-карта марин, маршруты и 26 моделей лодок?',
    bridgeSubtitle:
      'Все технические детали по акватории и обучению мы вынесли в нашу яхтенную энциклопедию.',
    bridgeCards: [
      {
        href: '/yachting',
        badge: '3D-КАРТА И МАРШРУТЫ',
        title: 'Яхтинг от Мармариса до Каша',
        desc: '14 марин и верфей с VHF-каналами, таможни на Грецию, 4 Голубых круиза по дням и судовые магазины.',
      },
      {
        href: '/yachting/fleet',
        badge: 'ЭНЦИКЛОПЕДИЯ 26 МОДЕЛЕЙ',
        title: 'Bavaria, Lagoon, Bali и Гулеты',
        desc: 'Сравнение 3 яхт бок о бок: длина, осадка, объём баков, реальные болячки на Check-in и советы.',
      },
      {
        href: '/yachting/pilot',
        badge: 'ЛОЦИЯ И ШКОЛЫ IYT/RYA',
        title: 'Шкиперский справочник и курсы',
        desc: 'Якорные стоянки с укрытием от мельтеми, ветровая роза, обучение на права и поиск экипажа.',
      },
    ],

    faqTitle: 'Частые вопросы по аренде яхт и гулет (FAQ)',
    disclaimerText:
      'Ценовые ориентиры 2026 года зависят от года постройки судна, конкретной марины и курса EUR. Финальные условия Transitlog и депозита проверяйте в договоре выбранной чартерной компании.',
  },
  en: {
    fmtEyebrow: 'HOW TO PICK THE RIGHT CHARTER',
    fmtTitle: '3 Distinct Boat Charter Formats Around Dalaman (Göcek, Fethiye, Marmaris)',
    fmtSubtitle:
      '“Renting a yacht” in Turkey spans wildly different experiences and budgets. Compare the three core setups before checking aggregators.',
    durationLbl: 'Duration',
    guestsLbl: 'Capacity',
    crewLbl: 'Crew & license:',
    includedLbl: 'Included:',
    extraLbl: 'Paid extra:',
    bestForLbl: 'Best suited for:',
    calcThisBtn: 'Estimate budget for this format ↓',

    calcEyebrow: '2026 PER-PERSON BUDGET CALCULATOR',
    calcTitle: 'What a Day or Week on the Water Actually Costs Per Guest',
    calcSubtitle:
      'Factors in Muğla seasonality, mandatory Transitlog permits, cleaning, gulet meals (Full Board/APA), and optional skippers.',
    formatSelectLbl: '1. Charter format:',
    seasonSelectLbl: '2. Travel season:',
    seasons: [
      { id: 'low', label: 'Spring / Late Autumn (Apr–May, Oct)' },
      { id: 'mid', label: 'Shoulder Season (June & September)' },
      { id: 'peak', label: 'Peak Summer (July – August)' },
    ],
    guestsCountLbl: '3. Group size (split evenly per guest):',
    catamaranToggle: 'Upgrade to Catamaran / Luxury Tier (+45%)',
    skipperToggle: 'Hire a professional skipper (€200/day, if no IYT/RYA license)',
    guletMealsToggle: 'Add Chef Full Board meals (~€65/person/day)',
    baseCharterLine: 'Headline vessel charter:',
    extrasLine: 'Mandatory extras (Transitlog + cleaning / fuel or meals):',
    skipperLine: 'Hired skipper fee (7 days):',
    totalBoatLine: 'Estimated total for whole boat:',
    perPersonLabel: 'Cost per person:',
    perPersonSub: 'split across your selected guest count',
    depositNoteBareboat:
      'Marina bases also hold a €2,500–€3,500 refundable card security deposit; diesel & private marina berths paid at check-out.',
    depositNoteCrewed:
      'Zero hull security deposit required (covered by crew); customary crew gratuity is ~5–10% at trip end.',

    costsEyebrow: 'NO CHECK-IN SURPRISES',
    costsTitle: '5 Mandatory Extras & Deposit Rules New Charterers Miss',
    costsSubtitle:
      'Headline search rates exclude Turkish maritime permits and cleaning — verify all five line items upfront.',

    portsEyebrow: 'EMBARKATION MARINAS',
    portsTitle: '4 Key Departure Ports & Transfer Times From Dalaman Airport (DLM)',
    portsSubtitle:
      'Göcek marinas sit just 20 minutes from DLM arrivals, opening straight into sheltered 12-Island waters.',
    portBestLbl: 'Best for:',

    platEyebrow: 'WHERE TO COMPARE & BOOK',
    platTitle: '3 Trusted Platforms + Direct Owner Slot',
    platSubtitle:
      'Verified charter aggregators offering escrow card protection and transparent mandatory extras.',
    openPlatformBtn: 'Browse boats in Göcek / Muğla',

    partnerBadge: 'DIRECT FLEET PARTNERSHIPS',
    partnerTitle: 'Operate Gulets or a Charter Fleet in Göcek, Fethiye or Marmaris?',
    partnerBody:
      'We keep this slot open for licensed local yacht owners and fleet managers looking to list direct vessels across 4 languages without fake middleman leads.',
    partnerEmailBtn: 'Contact Editorial Team for Partnership',
    partnerEmailSubject: 'Yacht & Gulet Charter Partnership (dalaman.info)',
    partnerCatalogBtn: 'Local Operators & Vessels',
    featuredEyebrow: 'FETHİYE / GÖCEK • 24M WOODEN GULET',
    featuredTitle: 'Gulet Afilli (24 m): 5 En-Suite Cabins (2 Master + 3 Double), up to 10 Guests',
    featuredDesc:
      'Private wooden gulet out of Fethiye & Göcek: 15 real onboard photos, 3–4 person crew with private chef, group cost estimator, and 2026 seasonal reference rates from €1,300/night.',
    featuredPrice: 'from €1,300 / night (2026 ref.)',
    featuredPartnerBtn: 'Gulet Afilli Profile →',
    featuredTourBtn: '7-Night Blue Cruise',
    featuredGuideBtn: 'Gulet Guide',

    bridgeEyebrow: 'HOW THIS DIFFERS FROM OUR YACHTING ENCYCLOPEDIA',
    bridgeTitle: 'Looking for 3D Marina Maps, Day-by-Day Cruises & 26 Boat Models?',
    bridgeSubtitle:
      'Deep technical specs, VHF channels, boatyards, and RYA/IYT sailing schools live in our dedicated Yachting Portal.',
    bridgeCards: [
      {
        href: '/yachting',
        badge: '3D MAP & BLUE CRUISES',
        title: 'Yachting Portal (Marmaris to Kaş)',
        desc: '14 marinas with VHF channels, Greek customs ports of entry, 4 itineraries & marine chandleries.',
      },
      {
        href: '/yachting/fleet',
        badge: '26 BOAT MODELS',
        title: 'Bavaria, Lagoon, Bali & Gulets',
        desc: 'Compare 3 models side by side: LOA, draft, tank capacity & marina check-in inspection tips.',
      },
      {
        href: '/yachting/pilot',
        badge: 'PILOT & SCHOOLS',
        title: 'Coastal Pilotage & IYT/RYA',
        desc: 'Meltemi anchorage protection, wind patterns, skipper training & crew matching.',
      },
    ],

    faqTitle: 'Yacht & Gulet Rental FAQ (2026)',
    disclaimerText:
      '2026 benchmarks reflect typical Muğla market ranges and vary by vessel build year, operator, and EUR/TRY adjustments. Always confirm exact Transitlog & fuel clauses before booking.',
  },
  de: {
    fmtEyebrow: 'WELCHES FORMAT PASST ZU IHNEN?',
    fmtTitle: '3 Charter-Formate rund um Dalaman (Göcek, Fethiye, Marmaris)',
    fmtSubtitle:
      '„Yacht mieten“ bedeutet in der Türkei je nach Boot und Crew völlig unterschiedliche Preise und Abläufe.',
    durationLbl: 'Dauer',
    guestsLbl: 'Kapazität',
    crewLbl: 'Crew & Schein:',
    includedLbl: 'Inklusive:',
    extraLbl: 'Zusatzkosten:',
    bestForLbl: 'Ideal für:',
    calcThisBtn: 'Budget für dieses Format berechnen ↓',

    calcEyebrow: 'KOSTENRECHNER PRO PERSON • 2026',
    calcTitle: 'Was ein Tag oder eine Woche auf dem Wasser pro Person wirklich kostet',
    calcSubtitle:
      'Berücksichtigt Saisonzeiten, Transitlog, Endreinigung, Verpflegung (Full Board/APA) sowie optionalen Skipper.',
    formatSelectLbl: '1. Charter-Format:',
    seasonSelectLbl: '2. Reisezeit:',
    seasons: [
      { id: 'low', label: 'Frühjahr / Spätherbst (Apr–Mai, Okt)' },
      { id: 'mid', label: 'Nebensaison (Juni & September)' },
      { id: 'peak', label: 'Hochsaison (Juli – August)' },
    ],
    guestsCountLbl: '3. Personen in Ihrer Gruppe:',
    catamaranToggle: 'Upgrade auf Katamaran / Luxusklasse (+45 %)',
    skipperToggle: 'Skipper zubuchen (ca. 200 €/Tag ohne SBF See/ICC/IYT)',
    guletMealsToggle: 'Vollpension durch Bordkoch einrechnen (~65 €/Pers./Tag)',
    baseCharterLine: 'Reine Bootsmiete:',
    extrasLine: 'Pflicht-Nebenkosten (Transitlog + Reinigung / Verpflegung):',
    skipperLine: 'Honorar Miet-Skipper (7 Tage):',
    totalBoatLine: 'Gesamtbudget für das Boot:',
    perPersonLabel: 'Kosten pro Person:',
    perPersonSub: 'bei Aufteilung auf Ihre Gruppengröße',
    depositNoteBareboat:
      'Vor Ort wird zusätzlich eine rückzahlbare Kaution (2.500–3.500 € per Kreditkarte) geblockt; Diesel nach Verbrauch.',
    depositNoteCrewed:
      'Keine Schiffskaution bei Crewed Gulets; übliches Crew-Trinkgeld ca. 5–10 %.',

    costsEyebrow: 'VOLLE PREISTRANSPARENZ',
    costsTitle: '5 Nebenkosten & Kautionsregeln beim Yachtcharter',
    costsSubtitle:
      'Reine Suchmaschinen-Preise enthalten oft weder Transitlog noch Endreinigung.',

    portsEyebrow: 'ABFAHRTSHÄFEN',
    portsTitle: '4 Haupthäfen & Transferdauer ab Flughafen Dalaman (DLM)',
    portsSubtitle:
      'Ab dem Terminal DLM erreichen Sie die Marinas von Göcek in nur 20 Minuten.',
    portBestLbl: 'Am besten für:',

    platEyebrow: 'SERIÖSE BUCHUNGSPLATTFORMEN',
    platTitle: '3 etablierte Charter-Portale + Partner-Slot für Eigner',
    platSubtitle:
      'Geprüfte Marktplätze mit sicherer Kartenzahlung und transparenten Hafenbedingungen.',
    openPlatformBtn: 'Boote in Göcek / Muğla prüfen',

    partnerBadge: 'KOOPERATION FÜR CHARTERBASEN',
    partnerTitle: 'Sie betreiben ein Gulet oder eine Flotte in Göcek / Fethiye?',
    partnerBody:
      'Wir vergeben diesen Bereich an seriöse Flottenbetreiber für eine transparente Präsenz auf Deutsch, Englisch, Russisch und Türkisch.',
    partnerEmailBtn: 'Redaktion per E-Mail kontaktieren',
    partnerEmailSubject: 'Yachtcharter Partnerschaft (dalaman.info)',
    partnerCatalogBtn: 'Lokale Anbieter & Schiffe',
    featuredEyebrow: 'FETHİYE / GÖCEK • 24M HOLZ-GULET',
    featuredTitle: 'Gulet Afilli (24 m): 5 Suiten (2 Master + 3 Double) für bis zu 10 Gäste',
    featuredDesc:
      'Privates Holz-Gulet ab Fethiye & Göcek: 15 Originalfotos, komplette Crew mit Privatkoch, Pro-Kopf-Rechner und Saison-Richtwerte 2026 ab 1.300 €/Nacht.',
    featuredPrice: 'ab 1.300 € / Nacht (Richtwert 2026)',
    featuredPartnerBtn: 'Gulet Afilli ansehen →',
    featuredTourBtn: '7-Nächte-Törn',
    featuredGuideBtn: 'Gulet-Ratgeber',

    bridgeEyebrow: 'ABGRENZUNG ZUR YACHTING-ENZYKLOPÄDIE',
    bridgeTitle: '3D-Marinakarte, Törnvorschläge & 26 Bootsmodelle im Detail?',
    bridgeSubtitle:
      'Technische Daten, VHF-Kanäle und Infos zu Segelschulen finden Sie in unserem großen Yachting-Portal.',
    bridgeCards: [
      {
        href: '/yachting',
        badge: '3D-KARTE & TÖRNS',
        title: 'Yachting von Marmaris bis Kaş',
        desc: '14 Marinas & Werften, Zollhäfen Richtung Griechenland, 4 Blaue-Reisen-Routen & Ausrüster.',
      },
      {
        href: '/yachting/fleet',
        badge: '26 BOOTSMMODELLE',
        title: 'Bavaria, Lagoon, Bali & Gulets',
        desc: 'Direktvergleich von 3 Yachten inkl. Tiefgang, Wassertanks & Check-in-Tipps.',
      },
      {
        href: '/yachting/pilot',
        badge: 'REVIERFÜHRER & SCHULEN',
        title: 'Hafenhandbuch & IYT/RYA',
        desc: 'Ankerbuchten bei Meltemi-Wind, Windverhältnisse & Segelscheine vor Ort.',
      },
    ],

    faqTitle: 'Häufige Fragen zu Yacht- & Guletcharter (FAQ)',
    disclaimerText:
      'Alle Preise sind Richtwerte für 2026 und variieren je nach Baujahr, Werft und Buchungszeitpunkt.',
  },
  tr: {
    fmtEyebrow: 'DOĞRU TEKNEYİ NASIL SEÇERSİNİZ?',
    fmtTitle: 'Dalaman Çevresinde 3 Farklı Tekne Kiralama Formatı',
    fmtSubtitle:
      'Göcek, Fethiye ve Marmaris’te bütçe ve hizmet açısından 3 tamamen farklı kiralama modeli vardır. Karşılaştırıp grup maliyetini hesaplayın.',
    durationLbl: 'Süre',
    guestsLbl: 'Kapasite',
    crewLbl: 'Mürettebat / Ehliyet:',
    includedLbl: 'Fiyata dahil:',
    extraLbl: 'Ekstralar:',
    bestForLbl: 'Kimler için ideal:',
    calcThisBtn: 'Bu formatın bütçesini hesapla ↓',

    calcEyebrow: '2026 KİŞİ BAŞI GERÇEK MALİYET HESABI',
    calcTitle: 'Grup İçin Günlük veya Haftalık Tekne Bütçesi Hesaplayıcı',
    calcSubtitle:
      'Sezon çarpanları, Transitlog belgesi, son temizlik, gulet kumanyası/yemek ve isteğe bağlı kaptan ücretini net gösterir.',
    formatSelectLbl: '1. Kiralama formatı:',
    seasonSelectLbl: '2. Sezon:',
    seasons: [
      { id: 'low', label: 'İlkbahar / Sonbahar (Nis–May, Eki)' },
      { id: 'mid', label: 'Orta Sezon (Haziran ve Eylül)' },
      { id: 'peak', label: 'Yüksek Sezon (Temmuz – Ağustos)' },
    ],
    guestsCountLbl: '3. Gruptaki toplam kişi sayısı:',
    catamaranToggle: 'Katamaran veya Lüks Sınıf Yükseltmesi (+%45)',
    skipperToggle: 'Kaptan ekle (~€200/gün — ADB/IYT belgeniz yoksa)',
    guletMealsToggle: 'Gulette aşçılı tam pansiyon yemek menüsü (~€65/kişi/gün)',
    baseCharterLine: 'Taban tekne kirası:',
    extrasLine: 'Zorunlu ekstralar (Transitlog + temizlik veya yemek/yakıt):',
    skipperLine: 'Kiralık kaptan ücreti (7 gün):',
    totalBoatLine: 'Tekne için toplam tahmini tutar:',
    perPersonLabel: 'Kişi başı düşen tutar:',
    perPersonSub: 'seçilen misafir sayısına bölünmüştür',
    depositNoteBareboat:
      'Kaptansız kiralamada marinada €2.500–€3.500 kart depozitosu bloke edilir; yakıt ve özel marina bağlaması çıkışta ödenir.',
    depositNoteCrewed:
      'Mürettebatlı guletlerde misafirden tekne depozitosu alınmaz; tur sonunda %5–10 ekip bahşişi adettendir.',

    costsEyebrow: 'ŞEFFAF BÜTÇE REHBERİ',
    costsTitle: 'Kiralama Öncesi Bilinmesi Gereken 5 Zorunlu Ek Masraf',
    costsSubtitle:
      'Listelenen tekne kira bedeline eklenen resmî belgeler, temizlik ve yakıt kuralları.',

    portsEyebrow: 'KALKIŞ LİMANLARI',
    portsTitle: '4 Ana Marina ve Dalaman Havalimanı’na (DLM) Mesafeler',
    portsSubtitle:
      'DLM Havalimanı’ndan Göcek marinalarına ulaşım sadece 20 dakika sürer.',
    portBestLbl: 'En uygun format:',

    platEyebrow: 'NEREDEN ARAŞTIRILIR VE KİRALANIR?',
    platTitle: '3 Güvenilir Tekne Platformu + Filo Sahipleri İçin İş Birliği',
    platSubtitle:
      'Gerçek tekne değerlendirmeleri ve güvenli ödeme sunan uluslararası ve yerel platformlar.',
    openPlatformBtn: 'Göcek / Muğla teknelerini gör',

    partnerBadge: 'FİLO VE KAPTAN İŞ BİRLİĞİ',
    partnerTitle: 'Göcek, Fethiye veya Marmaris’te Gulet / Yat İşletmecisi misiniz?',
    partnerBody:
      'Sahte aracı yönlendirmeleri olmadan doğrudan filolarınızı 4 dilde tanıtmak için editör ekibimizle iletişime geçebilirsiniz.',
    partnerEmailBtn: 'İş Birliği İçin E-Posta Gönderin',
    partnerEmailSubject: 'Yat ve Gulet Kiralama İş Birliği (dalaman.info)',
    partnerCatalogBtn: 'Yerel Tekneler ve İşletmeler',
    featuredEyebrow: 'FETHİYE / GÖCEK • 24M AHŞAP GULET',
    featuredTitle: 'Afilli Gulet (24 m): 5 Özel Banyolu Kabin (2 Master + 3 Double), 10 Misafir',
    featuredDesc:
      'Fethiye ve Göcek çıkışlı özel ahşap gulet: 15 gerçek tekne fotoğrafı, kaptan ve aşçılı ekip, kişi başı maliyet hesabı ve gecelik €1.300’dan başlayan 2026 sezon referansları.',
    featuredPrice: 'gecelik €1.300’dan (2026 ref.)',
    featuredPartnerBtn: 'Afilli Gulet Sayfası →',
    featuredTourBtn: '7 Gecelik Mavi Tur',
    featuredGuideBtn: 'Gulet Rehberi',

    bridgeEyebrow: 'YATÇILIK ANSİKLOPEDİMİZLE BAĞLANTI',
    bridgeTitle: '3D Marina Haritası, Mavi Yolculuk Rotaları ve 26 Tekne Modeli',
    bridgeSubtitle:
      'Teknik ölçüleri, VHF kanallarını ve kaptanlık eğitimlerini incelemek için Yatçılık portalımıza geçin.',
    bridgeCards: [
      {
        href: '/yachting',
        badge: '3D HARİTA VE ROTALAR',
        title: 'Marmaris’ten Kaş’a Yatçılık',
        desc: 'VHF kanallarıyla 14 marina, Yunan adaları gümrük kapıları, 4 rota ve yat marketleri.',
      },
      {
        href: '/yachting/fleet',
        badge: '26 TEKNE MODELİ',
        title: 'Bavaria, Lagoon, Bali ve Guletler',
        desc: 'Tam boy, su çekimi, tank kapasitesi ve check-in kontrol noktalarıyla 3’lü model kıyaslama.',
      },
      {
        href: '/yachting/pilot',
        badge: 'SEYİR REHBERİ & OKULLAR',
        title: 'Koy Rehberi ve IYT/RYA',
        desc: 'Meltem rüzgarına kapalı koylar, demirleme kuralları ve kaptanlık eğitimleri.',
      },
    ],

    faqTitle: 'Yat ve Gulet Kiralama Hakkında SSS (2026)',
    disclaimerText:
      '2026 fiyat aralıkları teknenin yapım yılına, marinalara ve sezona göre değişkenlik gösterir.',
  },
};

export default function YachtRentalClient({ locale }: { locale?: string }) {
  const activeLocale = resolveYachtRentalLocale(locale);
  const t = UI_COPY[activeLocale];

  const [calcFormat, setCalcFormat] = useState<CharterFormatId>('gulet_week');
  const [season, setSeason] = useState<SeasonTierId>('mid');
  const [guests, setGuests] = useState<number>(8);
  const [upgradeCatamaran, setUpgradeCatamaran] = useState<boolean>(false);
  const [needSkipper, setNeedSkipper] = useState<boolean>(true);
  const [includeGuletMeals, setIncludeGuletMeals] = useState<boolean>(true);
  const [openFaq, setOpenFaq] = useState<string>(YACHT_RENTAL_FAQS[0].id);

  const seasonMultiplier = season === 'low' ? 0.78 : season === 'peak' ? 1.28 : 1.0;

  let baseCharterEur = 0;
  let extrasEur = 0;
  let skipperEur = 0;

  if (calcFormat === 'daily') {
    const rawDaily = upgradeCatamaran ? 950 : 620;
    baseCharterEur = Math.round(rawDaily * seasonMultiplier);
    extrasEur = includeGuletMeals ? guests * 30 : 0; // Optional lunch/drinks add-on
  } else if (calcFormat === 'gulet_week') {
    const rawGulet = upgradeCatamaran ? 16500 : 10500;
    baseCharterEur = Math.round(rawGulet * seasonMultiplier);
    extrasEur = includeGuletMeals ? guests * 65 * 7 : 0;
  } else {
    const rawBareboat = upgradeCatamaran ? 6400 : 3500;
    baseCharterEur = Math.round(rawBareboat * seasonMultiplier);
    extrasEur = upgradeCatamaran ? 400 : 310; // Transitlog + end cleaning avg
    skipperEur = needSkipper ? 200 * 7 : 0;
  }

  const totalBoatEur = baseCharterEur + extrasEur + skipperEur;
  const perPersonEur = guests > 0 ? Math.round(totalBoatEur / guests) : totalBoatEur;

  const selectFormatAndScroll = (fmt: CharterFormatId) => {
    setCalcFormat(fmt);
    const el = document.getElementById('charter-calculator');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const partnerMailHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    t.partnerEmailSubject
  )}`;

  const fmtEur = (val: number) => `€${val.toLocaleString('en-US')}`;

  return (
    <div className="space-y-12 md:space-y-16">
      {/* SECTION 1: 3 Charter Formats */}
      <section id="charter-formats" className="scroll-mt-24 space-y-6">
        <div className="max-w-3xl">
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-cyan-700 mb-1.5">
            {t.fmtEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.fmtTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.fmtSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CHARTER_FORMATS.map((fmt) => (
            <div
              key={fmt.id}
              className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between hover:border-cyan-300 transition-colors"
            >
              <div>
                <div className="relative h-52 bg-slate-900">
                  <Image
                    src={fmt.image}
                    alt={fmt.title[activeLocale]}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 right-4 inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-950/80 text-cyan-200 border border-white/15 backdrop-blur-sm w-fit">
                    {fmt.badge[activeLocale]}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 leading-snug mb-1.5">
                      {fmt.title[activeLocale]}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {fmt.subtitle[activeLocale]}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-cyan-50/70 border border-cyan-200 p-3.5 text-center">
                    <span className="text-sm md:text-base font-black text-cyan-950">
                      {fmt.priceRangeEur[activeLocale]}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                      <span className="block text-[10px] font-bold text-slate-500">
                        {t.durationLbl}
                      </span>
                      <span className="font-extrabold text-slate-900">
                        {fmt.durationLabel[activeLocale]}
                      </span>
                    </div>
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                      <span className="block text-[10px] font-bold text-slate-500">
                        {t.guestsLbl}
                      </span>
                      <span className="font-extrabold text-slate-900">
                        {fmt.guestsRange[activeLocale]}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
                    <p>
                      <strong className="text-slate-900">{t.crewLbl} </strong>
                      {fmt.crewModel[activeLocale]}
                    </p>
                    <p>
                      <strong className="text-emerald-800">{t.includedLbl} </strong>
                      {fmt.included[activeLocale]}
                    </p>
                    <p>
                      <strong className="text-amber-800">{t.extraLbl} </strong>
                      {fmt.extraCosts[activeLocale]}
                    </p>
                    <p className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                      <strong className="text-slate-900">{t.bestForLbl} </strong>
                      {fmt.bestFor[activeLocale]}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => selectFormatAndScroll(fmt.id)}
                  className="w-full py-3 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors"
                >
                  {t.calcThisBtn}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: Per-Person Budget Calculator */}
      <section
        id="charter-calculator"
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Controls */}
          <div className="lg:col-span-7 rounded-2xl bg-slate-50 border border-slate-200 p-5 md:p-6 space-y-5">
            <div>
              <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">
                {t.formatSelectLbl}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {CHARTER_FORMATS.map((fmt) => {
                  const active = calcFormat === fmt.id;
                  return (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => setCalcFormat(fmt.id)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-extrabold border text-left transition-all ${
                        active
                          ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-400'
                      }`}
                    >
                      {fmt.title[activeLocale]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">
                {t.seasonSelectLbl}
              </span>
              <div className="flex flex-wrap gap-2">
                {t.seasons.map((s) => {
                  const active = season === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSeason(s.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                        active
                          ? 'bg-cyan-700 text-white border-cyan-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-400'
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                  <FaUsers size={12} />
                  <span>{t.guestsCountLbl}</span>
                </span>
                <span className="text-sm font-black text-cyan-800 bg-cyan-50 border border-cyan-200 px-2.5 py-0.5 rounded-lg">
                  {guests}
                </span>
              </div>
              <input
                type="range"
                min={2}
                max={12}
                step={1}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full accent-cyan-700 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-bold text-slate-400 mt-1">
                <span>2</span>
                <span>4</span>
                <span>6</span>
                <span>8</span>
                <span>10</span>
                <span>12</span>
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-200">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={upgradeCatamaran}
                  onChange={(e) => setUpgradeCatamaran(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 accent-cyan-700"
                />
                <span className="text-xs sm:text-sm font-bold text-slate-800">
                  {t.catamaranToggle}
                </span>
              </label>

              {calcFormat === 'bareboat_week' && (
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={needSkipper}
                    onChange={(e) => setNeedSkipper(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 accent-cyan-700"
                  />
                  <span className="text-xs sm:text-sm font-bold text-slate-800">
                    {t.skipperToggle}
                  </span>
                </label>
              )}

              {(calcFormat === 'gulet_week' || calcFormat === 'daily') && (
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeGuletMeals}
                    onChange={(e) => setIncludeGuletMeals(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 accent-cyan-700"
                  />
                  <span className="text-xs sm:text-sm font-bold text-slate-800">
                    {t.guletMealsToggle}
                  </span>
                </label>
              )}
            </div>
          </div>

          {/* Results Card */}
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-sky-50 via-white to-cyan-50 border border-sky-200/80 text-slate-900 p-6 flex flex-col justify-between space-y-5 shadow-sm">
            <div className="space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-slate-600">{t.baseCharterLine}</span>
                <span className="font-bold text-slate-900">{fmtEur(baseCharterEur)}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-600">{t.extrasLine}</span>
                <span className="font-bold text-slate-900">{fmtEur(extrasEur)}</span>
              </div>
              {calcFormat === 'bareboat_week' && (
                <div className="flex justify-between gap-2">
                  <span className="text-slate-600">{t.skipperLine}</span>
                  <span className="font-bold text-slate-900">{fmtEur(skipperEur)}</span>
                </div>
              )}
              <div className="flex justify-between gap-2 pt-3 border-t border-sky-200/80 font-extrabold text-base">
                <span className="text-slate-900">{t.totalBoatLine}</span>
                <span className="text-cyan-700">{fmtEur(totalBoatEur)}</span>
              </div>
            </div>

            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center">
              <span className="block text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 mb-1">
                {t.perPersonLabel}
              </span>
              <span className="block text-3xl md:text-4xl font-black text-emerald-700 tracking-tight">
                {fmtEur(perPersonEur)}
              </span>
              <span className="block text-xs text-emerald-700 mt-1">
                {t.perPersonSub} ({guests})
              </span>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-3.5 text-xs text-slate-600 leading-relaxed">
              {calcFormat === 'bareboat_week'
                ? t.depositNoteBareboat
                : t.depositNoteCrewed}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: 5 Hidden Costs & Embarkation Ports */}
      <section id="hidden-costs" className="scroll-mt-24 space-y-10">
        <div className="space-y-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-amber-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
              <FaWallet size={12} />
              <span>{t.costsEyebrow}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              {t.costsTitle}
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              {t.costsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {HIDDEN_COSTS_2026.map((cost) => (
              <div
                key={cost.id}
                className="rounded-3xl bg-white border border-slate-200 p-5 md:p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 mb-3">
                    {cost.badge[activeLocale]}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                    {cost.title[activeLocale]}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {cost.detail[activeLocale]}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-extrabold text-slate-900">
                  {cost.costRange[activeLocale]}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Embarkation Ports */}
        <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8 space-y-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
              <FaMapMarkerAlt size={12} />
              <span>{t.portsEyebrow}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              {t.portsTitle}
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              {t.portsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {EMBARKATION_PORTS.map((port) => (
              <div
                key={port.id}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-extrabold text-slate-900">
                    {port.name[activeLocale]}
                  </h3>
                  <span className="text-[11px] font-extrabold text-cyan-800 bg-cyan-50 border border-cyan-200 px-2.5 py-0.5 rounded-full">
                    {port.distanceFromDlm[activeLocale]}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {port.vibe[activeLocale]}
                </p>
                <p className="text-xs text-slate-800 pt-1">
                  <strong className="text-emerald-800">{t.portBestLbl} </strong>
                  {port.bestFormat[activeLocale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Booking Platforms + Direct Owner Partner Slot */}
      <section id="booking-platforms" className="scroll-mt-24 space-y-6">
        <div className="max-w-3xl">
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-cyan-700 mb-1.5">
            {t.platEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.platTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.platSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {BOOKING_PLATFORMS.map((plat) => (
            <div
              key={plat.id}
              className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col justify-between hover:border-cyan-300 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200">
                    {plat.badge[activeLocale]}
                  </span>
                  <code className="text-[11px] font-bold text-slate-400">{plat.domain}</code>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-2">{plat.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-3">
                  {plat.bestFor[activeLocale]}
                </p>
                <p className="text-xs text-emerald-900 bg-emerald-50/70 border border-emerald-200/70 rounded-xl p-3 mb-3 leading-relaxed">
                  {plat.pros[activeLocale]}
                </p>
                <p className="text-xs text-slate-500 italic mb-5 leading-relaxed">
                  {plat.tip[activeLocale]}
                </p>
              </div>

              <a
                href={getYachtPlatformUrl(
                  plat.id,
                  plat.urlByLocale[activeLocale],
                  `yacht_rental_${activeLocale}_${plat.id}`
                )}
                target="_blank"
                rel={AFFILIATE_LINK_REL}
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors"
              >
                <span>{t.openPlatformBtn}</span>
                <FaExternalLinkAlt size={10} />
              </a>
            </div>
          ))}
        </div>

        {/* Featured Gulet Card */}
        <div className="rounded-3xl bg-white border border-cyan-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="relative min-h-[220px] lg:col-span-4 bg-sky-50">
            <Image
              src="/images/partners/afilli-gulet/exterior-day.jpg"
              alt={t.featuredTitle}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
          <div className="p-6 md:p-7 lg:col-span-8 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-800">
                  <FaShip size={10} />
                  <span>{t.featuredEyebrow}</span>
                </span>
                <span className="text-xs font-black text-emerald-900 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  {t.featuredPrice}
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-extrabold text-slate-900">
                {t.featuredTitle}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.featuredDesc}</p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link
                href={`/${activeLocale}/partners/afilli-gulet`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-700 hover:bg-cyan-600 text-white text-xs font-extrabold transition-colors shadow-sm"
              >
                <span>{t.featuredPartnerBtn}</span>
              </Link>
              <Link
                href={`/${activeLocale}/excursions/afilli-gulet-weekly-blue-cruise`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-50 hover:bg-cyan-50 border border-cyan-200 text-cyan-900 text-xs font-extrabold transition-colors"
              >
                <span>{t.featuredTourBtn}</span>
              </Link>
              <Link
                href={`/${activeLocale}/articles/turkish-gulets-blue-cruise`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-extrabold transition-colors"
              >
                <span>{t.featuredGuideBtn}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Honest Partner Slot */}
        <div className="rounded-3xl bg-gradient-to-r from-amber-50 via-white to-sky-50 border border-amber-200 text-slate-900 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 mb-3">
              <FaHandshake size={11} />
              <span>{t.partnerBadge}</span>
            </span>
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 mb-2">{t.partnerTitle}</h3>
            <p className="text-sm text-slate-700 leading-relaxed">{t.partnerBody}</p>
          </div>
          <div className="shrink-0 space-y-2 text-left md:text-right">
            <div className="flex flex-wrap md:justify-end gap-2">
              <Link
                href={`/${activeLocale}/partners`}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-sky-50 border border-slate-300 text-slate-900 text-xs font-extrabold transition-colors"
              >
                <span>{t.partnerCatalogBtn}</span>
              </Link>
              <a
                href={partnerMailHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold transition-colors shadow-sm"
              >
                <FaEnvelope size={12} />
                <span>{t.partnerEmailBtn}</span>
              </a>
            </div>
            <span className="block text-xs text-slate-500 font-medium">
              {SITE_CONFIG.contactEmail}
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 5: Bridge to Yachting Encyclopedia */}
      <section className="rounded-3xl bg-gradient-to-br from-sky-50/90 via-white to-cyan-50/70 border border-sky-200/80 text-slate-900 p-6 md:p-8 space-y-6 shadow-sm">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaCompass size={12} />
            <span>{t.bridgeEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.bridgeTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.bridgeSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {t.bridgeCards.map((card, idx) => (
            <Link
              key={card.href}
              href={`/${activeLocale}${card.href}`}
              className="group rounded-2xl bg-white hover:bg-sky-50/70 border border-slate-200 hover:border-cyan-300 p-5 flex flex-col justify-between transition-all shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
                    {card.badge}
                  </span>
                  {idx === 0 ? (
                    <FaRoute size={13} className="text-cyan-600" />
                  ) : idx === 1 ? (
                    <FaShip size={13} className="text-cyan-600" />
                  ) : (
                    <FaGraduationCap size={14} className="text-cyan-600" />
                  )}
                </div>
                <h3 className="text-base font-extrabold text-slate-900 mb-2 group-hover:text-cyan-700 transition-colors">
                  {card.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">{card.desc}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-700">
                <FaAnchor size={10} />
                <FaArrowRight size={10} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* SECTION 6: FAQ Accordion + Disclaimer */}
      <section
        id="yacht-rental-faq"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
      >
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
          {t.faqTitle}
        </h2>

        <div className="space-y-3 mb-6">
          {YACHT_RENTAL_FAQS.map((faq) => {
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
          <p className="text-xs text-slate-600 leading-relaxed">{t.disclaimerText}</p>
        </div>
      </section>
    </div>
  );
}
