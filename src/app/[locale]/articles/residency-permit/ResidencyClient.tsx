"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import ContextualMonetizationBar from '@/app/components/ContextualMonetizationBar';
import {
  FaArrowRight,
  FaBuilding,
  FaCheck,
  FaCheckCircle,
  FaChevronDown,
  FaExclamationTriangle,
  FaExternalLinkAlt,
  FaInfoCircle,
  FaMapMarkerAlt,
  FaPassport,
  FaShieldAlt,
  FaSnowflake,
  FaSuitcase,
} from 'react-icons/fa';
import {
  IKAMET_CHECKLIST_ITEMS,
  IKAMET_PATHWAYS_2026,
  RELOCATION_ESSENTIALS,
  RESIDENCY_FAQS,
  VISA_FREE_RULES,
  resolveResidencyLocale,
  type IkametReliability,
  type LocaleCode,
  type PassportGroupId,
} from '@/lib/residency-hub';

interface ResidencyUiCopy {
  visaEyebrow: string;
  visaTitle: string;
  visaSubtitle: string;
  daysRuleLabel: string;
  entryDocLabel: string;
  longStayLabel: string;

  pathwaysEyebrow: string;
  pathwaysTitle: string;
  pathwaysSubtitle: string;
  reqLabel: string;
  tipLabel: string;

  checklistEyebrow: string;
  checklistTitle: string;
  checklistSubtitle: string;
  progressLabel: string;
  resetLabel: string;
  scamTitle: string;
  scamBody: string;
  officesTitle: string;
  officesList: { city: string; note: string }[];
  pttNote: string;

  mahalleEyebrow: string;
  mahalleTitle: string;
  mahalleSubtitle: string;
  mahalleBullets: string[];
  mahalleCheckBtn: string;
  winterBoxTitle: string;
  winterBoxBody: string;
  winterBoxCta: string;

  lifeEyebrow: string;
  lifeTitle: string;
  lifeSubtitle: string;

  faqTitle: string;
  disclaimerTitle: string;
  disclaimerBody: string;
}

const UI_COPY: Record<LocaleCode, ResidencyUiCopy> = {
  ru: {
    visaEyebrow: 'ПРАВИЛА ВЪЕЗДА И 6 ОСНОВАНИЙ В 2026 ГОДУ',
    visaTitle: 'Сколько можно жить без визы и на чём реально держится ВНЖ',
    visaSubtitle:
      'Выберите гражданство, чтобы увидеть ваш лимит безвизовых дней, требования к сроку действия паспорта и рабочие варианты долгой легализации.',
    daysRuleLabel: 'Режим пребывания',
    entryDocLabel: 'Требование к паспорту',
    longStayLabel: 'Рабочий путь на долгий срок',

    pathwaysEyebrow: 'СВЕТОФОР НАДЁЖНОСТИ ОСНОВАНИЙ • 2026',
    pathwaysTitle: '6 оснований для ВНЖ (İkamet) и рабочих виз: что одобряют, а где массовые отказы',
    pathwaysSubtitle:
      'Политика Управления по делам миграции (Göç İdaresi) радикально изменилась с 2022–2024 годов. Проверьте свой сценарий до подписания долгого контракта или залога.',
    reqLabel: 'Порог и условия',
    tipLabel: 'Практика в Мугле',

    checklistEyebrow: 'ПОДГОТОВКА К ПОДАЧЕ БЕЗ ПОСРЕДНИКОВ',
    checklistTitle: 'Интерактивный чеклист документов и офисы Göç İdaresi в провинции Мугла',
    checklistSubtitle:
      'Отмечайте готовые пункты — весь процесс анкетирования на e-ikamet занимает около 30 минут без платных агентств.',
    progressLabel: 'Готовность досье:',
    resetLabel: 'Сбросить отметки',
    scamTitle: 'Осторожно: сайты-клоны! Единственный портал — e-ikamet.goc.gov.tr',
    scamBody:
      'Поисковики часто выводят в рекламе сайты с похожими доменами (.com, .org, -turkey и т.д.), которые берут $150–400 просто за перепродажу бесплатной анкеты или похищают данные паспорта. Проверяйте окончание .gov.tr в адресной строке браузера.',
    officesTitle: 'Куда подают биометрию и папку документов в нашем регионе',
    officesList: [
      {
        city: 'Fethiye (Фетхие — İlçe Göç İdaresi)',
        note: 'Обслуживает Фетхие, Олюдениз, Хисароню, Геджек и соседний Даламан (если нет выездного приёма).',
      },
      {
        city: 'Marmaris (Мармарис — İlçe Göç İdaresi)',
        note: 'Отделение для Мармариса, Ичмелера и полуострова Датча.',
      },
      {
        city: 'Muğla İl Göç İdaresi (центр Мугла)',
        note: 'Головной офис провинции; туда же иногда назначают слоты по особым основаниям или апелляции (в т.ч. из Каша / Антальи смотрите свою провинцию: Каш относится уже к Antalya Göç İdaresi).',
      },
    ],
    pttNote:
      'Готовую пластиковую карту Кимлик / İkamet после одобрения приносит курьер государственной почты PTT по вашему адресу (если не застанет дома — карта ждёт в ближайшем отделении PTT).',

    mahalleEyebrow: 'КРИТИЧЕСКАЯ ПРОВЕРКА ПЕРЕД ЗАДАТКОМ',
    mahalleTitle: 'Квота 20% иностранцев (Kapalı Mahalle) и тест-драйв зимовкой',
    mahalleSubtitle:
      'Даже при покупке квартиры за $200 000+ или браке с гражданином Турции регистрация адреса в закрытом квартале даёт автоматический отказ.',
    mahalleBullets: [
      'С 2022 года действует лимит: если доля иностранцев в конкретном микрорайоне (mahalle) достигла 20%, квартал закрыт для первичной прописки по Икамету (свыше 1169 кварталов по всей стране).',
      'В туристических центрах (отдельные районы Фетхие, Чалыша, Мармариса, Калкана, Аланьи, Антальи) улицы рядом с морем закрываются и открываются точечно — статус нужно проверять прямо перед сделкой.',
      'Собственник квартиры при аренде под ВНЖ обязан не просто подписать договор, а присутствовать с вами у нотариуса (Noter) для заверения и подтверждения адреса.',
      'При переезде в другой город или смене квартиры в пределах Муглы необходимо уведомить Göç İdaresi и Nüfus (адресный регистр) в течение 20 рабочих дней.',
    ],
    mahalleCheckBtn: 'Открыть официальный список на goc.gov.tr',
    winterBoxTitle: 'Лайфхак от экспатов: сделайте «зимовку-тест» на 60+30 дней',
    winterBoxBody:
      'Не покупайте недвижимость за $200k в мае или августе после 2 недель отпуска. Приезжайте на ноябрь–февраль по безвизу (или на 90 дней для ЕС): посмотрите, как работает отопление/кондиционеры, сырость в домах, какие кафе открыты зимой и как далеко реальный рынок и врач.',
    winterBoxCta: 'Посмотреть погоду зимой на графике',

    lifeEyebrow: 'ПЕРВАЯ НЕДЕЛЯ ПОСЛЕ ПЕРЕЕЗДА',
    lifeTitle: 'Банки, блокировка IMEI телефона, налог на аренду и школы',
    lifeSubtitle:
      '4 бытовые реальности жизни в Даламане и Фетхие, с которыми сталкиваются все переехавшие в первые 120 дней.',

    faqTitle: 'Частые вопросы о ВНЖ, визаране и жизни в Мугле (FAQ)',
    disclaimerTitle: 'Юридическая точность и динамика правил',
    disclaimerBody:
      'Миграционные правила и пошлины Турции меняются ежегодно (а по закрытым махалле — регулярно). Материал актуализирован на 2026 год; перед покупкой недвижимости или подачей заявления сверяйте статус квартала и свежие бланки на официальном сайте Управления по делам миграции Турция (goc.gov.tr).',
  },
  en: {
    visaEyebrow: 'ENTRY WINDOWS & 6 PERMIT TRACKS IN 2026',
    visaTitle: 'Visa-Free Stay Limits vs. Real Long-Term Residency Routes',
    visaSubtitle:
      'Select your passport group to see visa-free limits, minimum passport validity, and realistic residency routes for Dalaman, Fethiye, and Kaş.',
    daysRuleLabel: 'Visa-free rule',
    entryDocLabel: 'Passport & entry requirement',
    longStayLabel: 'Viable long-stay route',

    pathwaysEyebrow: '2026 RELIABILITY MATRIX • MUĞLA PROVINCE',
    pathwaysTitle: '6 Residency & Visa Options: What Gets Approved vs. What Gets Rejected',
    pathwaysSubtitle:
      'Turkish immigration policy (Göç İdaresi) shifted dramatically after 2022–2024. Verify which track actually fits your profile before paying deposits.',
    reqLabel: 'Threshold & condition',
    tipLabel: 'Muğla local note',

    checklistEyebrow: 'SELF-FILING WITHOUT MIDDLEMEN',
    checklistTitle: 'Interactive Document Checklist & Muğla Göç İdaresi Offices',
    checklistSubtitle:
      'Tick off items as you prepare them — the official e-ikamet online form takes ~30 minutes and requires zero paid agents.',
    progressLabel: 'File readiness:',
    resetLabel: 'Reset checkboxes',
    scamTitle: 'Warning: Watch out for clone domains! Only use e-ikamet.goc.gov.tr',
    scamBody:
      'Search ads frequently promote lookalike domains (.com, .org, -turkey) charging $150–400 to resell the free official form or harvest passport data. Always verify the exact .gov.tr suffix in your browser bar.',
    officesTitle: 'Regional Migration Offices (Göç İdaresi) Handling Appointments',
    officesList: [
      {
        city: 'Fethiye District Migration Office (İlçe Göç İdaresi)',
        note: 'Covers Fethiye, Ölüdeniz, Göcek, and nearby Dalaman.',
      },
      {
        city: 'Marmaris District Migration Office (İlçe Göç İdaresi)',
        note: 'Handles Marmaris, İçmeler, and the Datça Peninsula.',
      },
      {
        city: 'Muğla Provincial Directorate (İl Göç İdaresi) / Kaş note',
        note: 'Main provincial headquarters in Muğla city. Note: Kaş & Kalkan sit across the border in Antalya province (Antalya Göç İdaresi).',
      },
    ],
    pttNote:
      'Once approved, your physical İkamet card is mailed via state post PTT to your registered Turkish address.',

    mahalleEyebrow: 'CHECK BEFORE SIGNING ANY DEED OR LEASE',
    mahalleTitle: 'The 20% Foreign Quota (Closed Mahalles) & Why You Should Winter Test-Drive First',
    mahalleSubtitle:
      'Even an eligible property above $200,000 cannot support a first-time residency address if the specific neighborhood has crossed Turkey’s 20% foreign resident threshold.',
    mahalleBullets: [
      'Neighborhoods (mahalles) where registered foreign residents exceed 20% of local population are frozen for new İkamet address registrations (1,169+ districts nationwide).',
      'Coastal hotspots in Fethiye, Çalış, Marmaris, and Antalya move dynamically — always confirm the exact mahalle code directly against the official goc.gov.tr list right before paying a deposit.',
      'Notarized rental leases alone rarely pass first-time touristic screening; where rentals are accepted (or on renewals), landlords must typically appear at the notary.',
      'Moving within Turkey requires updating your address with Göç İdaresi / Nüfus within 20 working days.',
    ],
    mahalleCheckBtn: 'Check official list on goc.gov.tr',
    winterBoxTitle: 'Expat reality check: Test-drive winter first on your 90-day visa-free stay',
    winterBoxBody:
      'Never buy a $200k apartment after a sunny 10-day August holiday. Spend November–January on a regular visa-free stay: test winter AC heating vs. mold, see which marinas and cafés stay open, and measure off-season rental value.',
    winterBoxCta: 'Inspect winter weather & rain days',

    lifeEyebrow: 'YOUR FIRST 120 DAYS AFTER MOVING',
    lifeTitle: 'Turkish Bank Accounts, 54,258 TRY Phone IMEI Tax, Law 7464 & Schools',
    lifeSubtitle:
      'The four practical hurdles every newcomer faces around Dalaman and Fethiye.',

    faqTitle: 'Residency, Visa-Run & Relocation FAQ (2026)',
    disclaimerTitle: 'Policy & Fee Notice',
    disclaimerBody:
      'Turkish migration rules, closed mahalle lists, and state fees (IMEI, card fees, insurance tables) are updated annually by decree. Always confirm current rules on the official Directorate of Migration Management portal (goc.gov.tr) before making binding financial commitments.',
  },
  de: {
    visaEyebrow: 'EINREISEFRISTEN & 6 İKAMET-WEGE 2026',
    visaTitle: '90/180-Tage-Regel vs. reale Wege zur Aufenthaltserlaubnis',
    visaSubtitle:
      'Wählen Sie Ihre Staatsangehörigkeit, um visafreie Fristen, Reisepasspflichten und belastbare Langzeitoptionen für Dalaman, Fethiye und Kaş anzuzeigen.',
    daysRuleLabel: 'Visafreier Aufenthalt',
    entryDocLabel: 'Reisepass & Einreise',
    longStayLabel: 'Realistischer Langzeitweg',

    pathwaysEyebrow: 'VERLÄSSLICHKEITS-AMPEL 2026 • PROVINZ MUĞLA',
    pathwaysTitle: '6 İkamet- & Visum-Optionen: Was bewilligt wird und wo Ablehnungen drohen',
    pathwaysSubtitle:
      'Die türkische Migrationsbehörde (Göç İdaresi) hat ihre Praxis seit 2022–2024 stark verschärft. Prüfen Sie Ihren Weg vor Anzahlungen oder Jahresmieten.',
    reqLabel: 'Voraussetzung & Schwelle',
    tipLabel: 'Praxis in Muğla',

    checklistEyebrow: 'SELBST ANMELDEN OHNE TEURE AGENTUREN',
    checklistTitle: 'Interaktive Checkliste & Göç-İdaresi-Ämter in Muğla',
    checklistSubtitle:
      'Haken Sie Ihre Unterlagen ab — das offizielle Online-Formular auf e-ikamet dauert ca. 30 Minuten und ist kostenlos ausfüllbar.',
    progressLabel: 'Unterlagen-Status:',
    resetLabel: 'Auswahl zurücksetzen',
    scamTitle: 'Achtung vor Fake-Portalen! Offiziell ist nur e-ikamet.goc.gov.tr',
    scamBody:
      'In Suchmaschinen werben oft Klon-Seiten (.com, .org, -turkey), die 150–400 USD für ein eigentlich kostenloses Formular verlangen oder Passdaten abgreifen. Achten Sie strikt auf .gov.tr.',
    officesTitle: 'Zuständige Ausländerbehörden (Göç İdaresi) in der Region',
    officesList: [
      {
        city: 'Fethiye İlçe Göç İdaresi',
        note: 'Zuständig für Fethiye, Ölüdeniz, Göcek und die Umgebung von Dalaman.',
      },
      {
        city: 'Marmaris İlçe Göç İdaresi',
        note: 'Zuständig für Marmaris, İçmeler und die Halbinsel Datça.',
      },
      {
        city: 'Muğla İl Göç İdaresi / Hinweis Kaş',
        note: 'Provinzhauptstelle in Muğla. Hinweis: Kaş und Kalkan gehören bereits zur Provinz Antalya (Antalya Göç İdaresi).',
      },
    ],
    pttNote:
      'Nach Genehmigung wird Ihre İkamet-Plastikkarte per staatlicher Post (PTT) an Ihre gemeldete Adresse geliefert.',

    mahalleEyebrow: 'PFLICHTPRÜFUNG VOR VERTRAGSUNTERSCHRIFT',
    mahalleTitle: '20-%-Ausländerquote (gesperrte Mahalles) & Winter-Testlauf statt Blindkauf',
    mahalleSubtitle:
      'Selbst ein Immobilienkauf über 200.000 USD berechtigt nicht zur Erstanmeldung, wenn der konkrete Stadtteil (Mahalle) die 20-%-Grenze überschritten hat.',
    mahalleBullets: [
      'Stadtteile mit über 20 % ausländischem Bevölkerungsanteil sind für neue İkamet-Adressen gesperrt (über 1.169 Bezirke landesweit).',
      'Küstenviertel in Fethiye, Çalış oder Marmaris ändern ihren Status teils kurzfristig — prüfen Sie die offizielle Liste auf goc.gov.tr unmittelbar vor jeder Anzahlung.',
      'Reine Mietverträge reichen für ein Erst-İkamet touristischer Art meist nicht mehr aus; bei Verlängerungen muss der Vermieter oft persönlich mit zum Notar.',
      'Adresswechsel innerhalb der Türkei müssen binnen 20 Werktagen gemeldet werden.',
    ],
    mahalleCheckBtn: 'Offizielle Liste auf goc.gov.tr öffnen',
    winterBoxTitle: 'Praxis-Tipp: Erst 1–3 Wintermonate im 90-Tage-Fenster testen',
    winterBoxBody:
      'Kaufen Sie keine Immobilie nach 14 Sonnentagen im August. Verbringen Sie November oder Januar vor Ort: Prüfen Sie Klimaanlagen-Heizung, Feuchtigkeit, offene Restaurants im Winter und die reale Erreichbarkeit von Ärzten.',
    winterBoxCta: 'Winterwetter & Regentage im Detail ansehen',

    lifeEyebrow: 'ALLTAG IN DEN ERSTEN 120 TAGEN',
    lifeTitle: 'Türkisches Bankkonto, IMEI-Steuer (54.258 TRY), Gesetz 7464 & Schulen',
    lifeSubtitle:
      'Die vier praktischen Hürden, die jeder Neuankömmling zwischen Dalaman, Fethiye und Kaş kennen sollte.',

    faqTitle: 'Häufige Fragen zu İkamet, Visa-Run & Alltag in Muğla (FAQ)',
    disclaimerTitle: 'Rechtlicher Hinweis zu Änderungen 2026',
    disclaimerBody:
      'Aufenthaltsgesetze, Sperrlisten für Stadtteile und staatliche Gebühren (IMEI, Karten- und Krankenversicherungssätze) werden in der Türkei laufend angepasst. Prüfen Sie vor Verträgen stets die offiziellen Hinweise unter goc.gov.tr.',
  },
  tr: {
    visaEyebrow: 'GİRİŞ SÜRELERİ VE 2026 İKAMET YOLLARI',
    visaTitle: 'Vizesiz Kalış Süreleri ve Gerçekçi Uzun Dönem İkamet Seçenekleri',
    visaSubtitle:
      'Yabancı pasaport grubunuzu seçerek vizesiz gün hakkını, pasaport geçerlilik kuralını ve Dalaman/Fethiye’de geçerli uzun dönem ikamet yollarını görün.',
    daysRuleLabel: 'Vizesiz kalış kuralı',
    entryDocLabel: 'Pasaport ve giriş şartı',
    longStayLabel: 'Geçerli uzun dönem yolu',

    pathwaysEyebrow: '2026 İKAMET GÜVENİLİRLİK MATRİSİ • MUĞLA',
    pathwaysTitle: '6 İkamet ve Çalışma İzni Yolu: Hangileri Onaylanır, Hangileri Risklidir?',
    pathwaysSubtitle:
      'Göç İdaresi uygulamaları 2022–2024 sonrası köklü biçimde sıkılaştırılmıştır. Kira veya tapu adımı atmadan önce geçerli yolu doğrulayın.',
    reqLabel: 'Eşik ve şart',
    tipLabel: 'Muğla yerel notu',

    checklistEyebrow: 'ARACISIZ RESMİ BAŞVURU HAZIRLIĞI',
    checklistTitle: 'İnteraktif Evrak Kontrol Listesi ve Muğla Göç İdaresi Birimleri',
    checklistSubtitle:
      'Hazırladığınız belgeleri işaretleyin — resmi e-ikamet formu yaklaşık 30 dakika sürer ve ek komisyon ödemeniz gerekmez.',
    progressLabel: 'Dosya hazırlığı:',
    resetLabel: 'İşaretleri sıfırla',
    scamTitle: 'Dikkat: Sahte sitelere kanmayın! Tek resmi adres: e-ikamet.goc.gov.tr',
    scamBody:
      'Arama motorlarında üst sırada çıkan .com veya .org uzantılı taklit siteler ücretsiz formu ücretli satmaya veya pasaport bilgilerini toplamaya çalışır. Adres çubuğunda mutlaka .gov.tr uzantısını kontrol edin.',
    officesTitle: 'Bölgemizdeki Yetkili Göç İdaresi Müdürlükleri',
    officesList: [
      {
        city: 'Fethiye İlçe Göç İdaresi',
        note: 'Fethiye, Ölüdeniz, Göcek ve çevre Dalaman başvurularıyla ilgilenir.',
      },
      {
        city: 'Marmaris İlçe Göç İdaresi',
        note: 'Marmaris, İçmeler ve Datça Yarımadası başvurularını yürütür.',
      },
      {
        city: 'Muğla İl Göç İdaresi / Kaş Notu',
        note: 'İl merkezi Menteşe’dedir. Not: Kaş ve Kalkan idari olarak Antalya iline bağlıdır (Antalya Göç İdaresi).',
      },
    ],
    pttNote:
      'Onaylanan ikamet kartınız devlet postası PTT Kargo ile kayıtlı Türkiye adresinize gönderilir.',

    mahalleEyebrow: 'KAPORA ÖNCESİ ZORUNLU KONTROL',
    mahalleTitle: '%20 Yabancı Kotası (Kapalı Mahalleler) ve Kış Denemesi Tavsiyesi',
    mahalleSubtitle:
      'Taşınmaz değeri $200.000 üzerinde olsa veya Türk eş söz konusu olsa bile kapalı mahallelerde ilk kez adres kaydı yapılamaz.',
    mahalleBullets: [
      'Yabancı nüfus oranı %20’yi aşan mahalleler (ülke genelinde 1.169’dan fazla mahalle) yeni ikamet adres kaydına kapatılmıştır.',
      'Fethiye, Çalış ve Marmaris’teki sahil mahallelerinde durum dönemsel güncellenir — kapora öncesi mutlaka goc.gov.tr resmi listesini kontrol edin.',
      'Kira kontratıyla yeni turistik ikamet başvuruları neredeyse tamamen reddedilmektedir; uzatma veya geçerli başvurularda ev sahibi ile noter onayı zorunludur.',
      'Adres değişikliğinde 20 iş günü içinde Göç İdaresi ve Nüfus bildirimini güncellemek gerekir.',
    ],
    mahalleCheckBtn: 'Resmi listeyi goc.gov.tr üzerinde aç',
    winterBoxTitle: 'Yerleşme öncesi altın kural: Kış aylarını 90 günlük vizesiz sürede test edin',
    winterBoxBody:
      'Yaz tatilinin sıcak atmosferiyle acele ev almayın. Kasım–Ocak döneminde bölgede kalarak klima ile ısınmayı, nem durumunu, kışın açık kalan işletmeleri ve sağlık/ulaşım olanaklarını yerinde görün.',
    winterBoxCta: 'Kış hava durumu ve yağış günlerini gör',

    lifeEyebrow: 'YERLEŞMENİN İLK 120 GÜNÜ',
    lifeTitle: 'Banka Hesabı, Telefon IMEI Harcı (54.258 TL), 7464 Sayılı Kanun ve Okullar',
    lifeSubtitle:
      'Dalaman ve Fethiye’de yerleşim kuran herkesin karşılaştığı 4 temel günlük kural.',

    faqTitle: 'İkamet İzni ve Yerleşme Hakkında Sıkça Sorulan Sorular (SSS)',
    disclaimerTitle: 'Güncel Mevzuat Uyarısı',
    disclaimerBody:
      'Türkiye göç mevzuatı, kapalı mahalle listeleri ve harç tutarları (IMEI, kart bedeli vb.) yıl içinde güncellenebilir. Bağlayıcı işlem öncesi resmi Göç İdaresi Başkanlığı (goc.gov.tr) duyurularını doğrulayın.',
  },
};

export default function ResidencyClient({ locale }: { locale?: string }) {
  const activeLocale = resolveResidencyLocale(locale);
  const t = UI_COPY[activeLocale];

  const [selectedPassport, setSelectedPassport] = useState<PassportGroupId>('ru');
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [openFaq, setOpenFaq] = useState<string>(RESIDENCY_FAQS[0].id);

  const activeVisaRule =
    VISA_FREE_RULES.find((r) => r.id === selectedPassport) || VISA_FREE_RULES[0];

  const toggleDoc = (id: string) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = IKAMET_CHECKLIST_ITEMS.filter((i) => checkedDocs[i.id]).length;
  const totalDocs = IKAMET_CHECKLIST_ITEMS.length;
  const progressPercent = Math.round((completedCount / totalDocs) * 100);

  const badgeStyle = (rel: IkametReliability) => {
    switch (rel) {
      case 'reliable':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'conditional':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'high_risk':
      default:
        return 'bg-rose-50 text-rose-800 border-rose-200';
    }
  };

  const cardBorderStyle = (rel: IkametReliability) => {
    switch (rel) {
      case 'reliable':
        return 'border-slate-200 hover:border-emerald-300';
      case 'conditional':
        return 'border-slate-200 hover:border-amber-300';
      case 'high_risk':
      default:
        return 'border-rose-200 bg-rose-50/30';
    }
  };

  return (
    <div className="space-y-12 md:space-y-16">
      {/* SECTION 1: Visa-Free Checker */}
      <section
        id="visa-free-checker"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
      >
        <div className="max-w-3xl mb-6">
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-cyan-700 mb-1.5">
            {t.visaEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.visaTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.visaSubtitle}
          </p>
        </div>

        {/* Passport Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {VISA_FREE_RULES.map((rule) => {
            const active = rule.id === selectedPassport;
            return (
              <button
                key={rule.id}
                type="button"
                onClick={() => setSelectedPassport(rule.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all border ${
                  active
                    ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-cyan-400 hover:bg-white'
                }`}
              >
                <FaPassport size={12} className={active ? 'text-white' : 'text-slate-400'} />
                <span>{rule.groupLabel[activeLocale]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Visa Rule Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-cyan-50/60 border border-cyan-200 p-5">
            <span className="block text-[11px] font-extrabold uppercase tracking-wider text-cyan-800 mb-1.5">
              {t.daysRuleLabel}
            </span>
            <p className="text-sm font-bold text-slate-900 leading-relaxed">
              {activeVisaRule.daysRule[activeLocale]}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5">
            <span className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1.5">
              {t.entryDocLabel}
            </span>
            <p className="text-sm text-slate-800 leading-relaxed">
              {activeVisaRule.entryDocNote[activeLocale]}
            </p>
          </div>
          <div className="rounded-2xl bg-emerald-50/50 border border-emerald-200 p-5">
            <span className="block text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 mb-1.5">
              {t.longStayLabel}
            </span>
            <p className="text-sm text-slate-800 leading-relaxed">
              {activeVisaRule.longStayPath[activeLocale]}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: 6 Ikamet Pathways 2026 */}
      <section className="space-y-6">
        <div className="max-w-3xl">
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-emerald-700 mb-1.5">
            {t.pathwaysEyebrow}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.pathwaysTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.pathwaysSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {IKAMET_PATHWAYS_2026.map((item) => (
            <div
              key={item.id}
              className={`rounded-3xl bg-white border p-5 md:p-6 shadow-sm flex flex-col justify-between transition-colors ${cardBorderStyle(
                item.reliability
              )}`}
            >
              <div>
                <span
                  className={`inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border mb-3 ${badgeStyle(
                    item.reliability
                  )}`}
                >
                  {item.statusBadge[activeLocale]}
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 mb-2 leading-snug">
                  {item.title[activeLocale]}
                </h3>
                <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 mb-3 text-xs">
                  <span className="font-bold text-slate-500">{t.reqLabel}: </span>
                  <span className="font-extrabold text-slate-900">
                    {item.thresholdOrRequirement[activeLocale]}
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {item.description[activeLocale]}
                </p>
              </div>

              <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-3 text-xs text-slate-800 leading-relaxed">
                <span className="font-extrabold text-amber-900">{t.tipLabel}: </span>
                {item.warningOrTip[activeLocale]}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: Interactive Document Checklist + Anti-Scam + Offices */}
      <section
        id="ikamet-checklist"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="max-w-2xl">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-cyan-700 mb-1.5">
              {t.checklistEyebrow}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
              {t.checklistTitle}
            </h2>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              {t.checklistSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3">
            <div>
              <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                {t.progressLabel}
              </span>
              <span className="text-lg font-extrabold text-slate-900">
                {completedCount} / {totalDocs} ({progressPercent}%)
              </span>
            </div>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={() => setCheckedDocs({})}
                className="text-xs font-bold text-rose-600 hover:underline ml-2"
              >
                {t.resetLabel}
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden mb-6">
          <div
            className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-6">
          {IKAMET_CHECKLIST_ITEMS.map((doc) => {
            const checked = !!checkedDocs[doc.id];
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => toggleDoc(doc.id)}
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
                    {doc.title[activeLocale]}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {doc.detail[activeLocale]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Anti-Scam Banner + Regional Offices */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-rose-50 border border-rose-200 p-5">
            <div className="flex items-start gap-3">
              <FaShieldAlt className="text-rose-600 shrink-0 mt-0.5" size={18} />
              <div>
                <h3 className="text-sm font-extrabold text-rose-950 mb-1.5">
                  {t.scamTitle}
                </h3>
                <p className="text-xs sm:text-sm text-rose-900/90 leading-relaxed">
                  {t.scamBody}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-sky-50 to-white border border-sky-200/80 text-slate-900 p-5 shadow-sm">
            <div className="flex items-center gap-2 text-cyan-700 font-extrabold text-xs uppercase tracking-wider mb-3">
              <FaMapMarkerAlt size={12} />
              <span>{t.officesTitle}</span>
            </div>
            <ul className="space-y-2.5 text-xs mb-3.5">
              {t.officesList.map((office) => (
                <li key={office.city} className="border-b border-sky-200/70 pb-2 last:border-0 last:pb-0">
                  <span className="block font-bold text-slate-900">{office.city}</span>
                  <span className="text-slate-600 leading-relaxed">{office.note}</span>
                </li>
              ))}
            </ul>
            <p className="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 leading-relaxed">
              {t.pttNote}
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: 20% Mahalle Quota Warning + Winter Test-Drive */}
      <section
        id="mahalle-warning"
        className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        <div className="lg:col-span-7 rounded-3xl bg-amber-50/70 border border-amber-200 p-6 md:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-amber-800 text-xs font-extrabold uppercase tracking-widest mb-1.5">
              <FaExclamationTriangle size={12} />
              <span>{t.mahalleEyebrow}</span>
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-2">
              {t.mahalleTitle}
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed mb-4">
              {t.mahalleSubtitle}
            </p>
            <ul className="space-y-2.5 mb-6">
              {t.mahalleBullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 leading-relaxed">
                  <FaCheckCircle className="text-amber-600 shrink-0 mt-1" size={12} />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <a
              href="https://www.goc.gov.tr/mahalle-kapatma-duyurusu-hk2"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-colors"
            >
              <span>{t.mahalleCheckBtn}</span>
              <FaExternalLinkAlt size={10} />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-sky-50 via-white to-cyan-50 border border-sky-200/80 text-slate-900 p-6 md:p-8 flex flex-col justify-between shadow-sm">
          <div>
            <div className="w-11 h-11 rounded-2xl bg-sky-100 border border-sky-200 flex items-center justify-center text-sky-700 mb-4">
              <FaSnowflake size={18} />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mb-3 leading-snug">
              {t.winterBoxTitle}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              {t.winterBoxBody}
            </p>
          </div>

          <Link
            href={`/${activeLocale}/articles/climate-and-seasons`}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors shadow-sm"
          >
            <span>{t.winterBoxCta}</span>
            <FaArrowRight size={11} />
          </Link>
        </div>
      </section>

      {/* SECTION 5: Everyday Relocation Essentials */}
      <section id="relocation-life" className="scroll-mt-24 space-y-6">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-cyan-700 text-xs font-extrabold uppercase tracking-widest mb-1.5">
            <FaSuitcase size={12} />
            <span>{t.lifeEyebrow}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            {t.lifeTitle}
          </h2>
          <p className="text-sm md:text-base text-slate-600 leading-relaxed">
            {t.lifeSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {RELOCATION_ESSENTIALS.map((card) => (
            <div
              key={card.id}
              className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col justify-between hover:border-cyan-300 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <FaBuilding size={12} className="text-cyan-600" />
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-700">
                    {card.badge[activeLocale]}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 mb-2">
                  {card.title[activeLocale]}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {card.description[activeLocale]}
                </p>
              </div>
              <Link
                href={`/${activeLocale}${card.linkHref}`}
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-cyan-700 hover:text-cyan-800"
              >
                <span>{card.linkLabel[activeLocale]}</span>
                <FaArrowRight size={10} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: FAQ Accordion + Disclaimer */}
      <section
        id="residency-faq"
        className="scroll-mt-24 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 md:p-8"
      >
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-6">
          {t.faqTitle}
        </h2>

        <div className="space-y-3 mb-6">
          {RESIDENCY_FAQS.map((faq) => {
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

      <ContextualMonetizationBar locale={activeLocale} preset="residency" />
    </div>
  );
}
