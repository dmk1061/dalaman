import type {
  IkametChecklistItem,
  IkametPathway2026,
  LocaleCode,
  RelocationEssentialCard,
  ResidencyFaq,
  VisaFreeRuleItem,
} from './types';

// SOURCE [29.11.2026]: Безвизовый въезд в Турцию и официальные типы ВНЖ (İkamet İzni) по закону № 6458, порог 200 000 USD по ТАПУ, закрытые кварталы (20% квота) и программа Digital Nomad Visa (URL: https://e-ikamet.goc.gov.tr, https://www.goc.gov.tr, https://digitalnomads.goturkiye.com, https://www.evisa.gov.tr)
export const VISA_FREE_RULES: VisaFreeRuleItem[] = [
  {
    id: 'eu_uk_us',
    groupLabel: {
      ru: 'ЕС / DACH / Великобритания / США / Канада',
      en: 'UK / EU / DACH / US / Canada Passports',
      de: 'Deutschland / Österreich / Schweiz / UK / USA',
      tr: 'AB / İngiltere / ABD / Kanada Pasaportları',
    },
    daysRule: {
      ru: 'До 90 дней без визы в течение каждых 180 дней (для большинства стран ЕС и UK; Австралии/Ирландии нужна e-Visa).',
      en: 'Up to 90 days visa-free within any rolling 180-day window (most EU/UK/US/CA citizens; AU/IE check evisa.gov.tr).',
      de: 'Bis zu 90 Tage visumfrei innerhalb von 180 Tagen (für DE, AT, CH, UK, USA).',
      tr: '180 günlük dönemde toplam 90 güne kadar vizesiz veya kapıda/e-vize ile kalış hakkı.',
    },
    entryDocNote: {
      ru: 'Критично для граждан ФРГ/Австрии: въехать как турист можно по ID-карте (Personalausweis), но подать на ВНЖ (İkamet) можно СТРОГО по загранпаспорту!',
      en: 'Crucial for German/Austrian citizens: while national ID cards allow tourist entry, applying for an İkamet requires a physical passport valid 60+ days past the permit.',
      de: 'Wichtig für DE/AT: Für den Urlaub genügt teils der Personalausweis, aber für jeden İkamet-Antrag ist zwingend ein gültiger Reisepass Pflicht!',
      tr: 'Almanya/Avusturya kimliğiyle turist girişi yapılabilse de İkamet başvurusu için mutlaka geçerli pasaport şarttır.',
    },
    longStayPath: {
      ru: 'После 90 дней: ВНЖ по ТАПУ ($200k), Digital Nomad Visa ($3 000/мес), семейный, рабочий или студенческий.',
      en: 'Beyond 90 days: $200k TAPU residency, Digital Nomad Visa ($3,000/mo), family, work, or TÖMER student permit.',
      de: 'Über 90 Tage: Eigentum (ab 200.000 $), Digital Nomad Visum (3.000 $/Monat), Familien-, Arbeits- oder Studenten-İkamet.',
      tr: '90 gün sonrası: 200.000 $ Konut (TAPU), Digital Nomad Vizesi, Aile, Çalışma veya TÖMER Öğrenci İkameti.',
    },
  },
  {
    id: 'ru',
    groupLabel: {
      ru: 'Граждане России (РФ)',
      en: 'Russian Federation Passports',
      de: 'Russische Staatsbürger',
      tr: 'Rusya Federasyonu Pasaportları',
    },
    daysRule: {
      ru: '60 дней подряд без визы + ещё 30 дней после выезда-въезда («визаран») — суммарно не более 90 дней за 180-дневный период.',
      en: '60 consecutive visa-free days + 30 more days after a brief exit/re-entry (max 90 total days per 180 days).',
      de: '60 Tage am Stück visumfrei + weitere 30 Tage nach kurzer Aus- und Wiedereinreise (max. 90 Tage je 180 Tage).',
      tr: 'Kesintisiz 60 gün + çıkış-girişle ek 30 gün (180 günde toplam en fazla 90 gün vizesiz kalış).',
    },
    entryDocNote: {
      ru: 'Для подачи на ВНЖ загранпаспорт должен действовать минимум на 60 дней дольше конца запрашиваемого Икамета.',
      en: 'Your passport must remain valid at least 60 days beyond the requested İkamet end date.',
      de: 'Der Reisepass muss mindestens 60 Tage über das gewünschte İkamet-Ende hinaus gültig sein.',
      tr: 'İkamet başvurusu için pasaportun talep edilen süreden en az 60 gün daha uzun geçerliliği olmalıdır.',
    },
    longStayPath: {
      ru: 'Первичные туристические ВНЖ по аренде массово не выдают — работают ТАПУ ($200k в открытом районе), семья, работа или очный TÖMER.',
      en: 'First-time rental touristic permits are routinely rejected—use $200k open-district TAPU, family, work, or TÖMER.',
      de: 'Erstanträge auf Mietbasis werden kaum genehmigt — verlässlich sind Eigentum (200.000 $), Familie, Arbeit oder TÖMER.',
      tr: 'İlk kez kira ile turistik ikamet onayı çok zordur; 200.000 $ konut, aile, çalışma veya TÖMER tercih edilir.',
    },
  },
  {
    id: 'cis_other',
    groupLabel: {
      ru: 'Казахстан, Беларусь, Украина и другие страны',
      en: 'Kazakhstan, Belarus, Ukraine & Other Nationals',
      de: 'Kasachstan, Belarus, Ukraine & weitere Staaten',
      tr: 'Kazakistan, Belarus, Ukrayna ve Diğer Ülkeler',
    },
    daysRule: {
      ru: 'В основном 30–90 дней в 180-дневный период (например, Казахстан и Украина — 90/180, Беларусь — 30 дней за въезд / 90 из 180). Проверьте evisa.gov.tr.',
      en: 'Typically 30 days per entry or 90/180 days total depending on bilateral treaties—confirm exact cap at evisa.gov.tr.',
      de: 'Je nach Herkunftsland meist 30 Tage pro Einreise bzw. 90 Tage in 180 Tagen — stets vorab unter evisa.gov.tr prüfen.',
      tr: 'Ülke anlaşmalarına göre tek girişte 30 veya 180 günde 90 gün kalış hakkı (güncel kontrol: evisa.gov.tr).',
    },
    entryDocNote: {
      ru: 'Все заявки на İkamet подаются строго ДО последнего дня легального безвизового пребывания.',
      en: 'Always file your online e-İkamet form BEFORE your final legal visa-free day expires.',
      de: 'Der Online-Antrag auf e-ikamet.goc.gov.tr muss zwingend vor Ablauf der visumfreien Tage erfolgen.',
      tr: 'Online başvuru mutlaka yasal vize/muafiyet süresi bitmeden önce tamamlanmalıdır.',
    },
    longStayPath: {
      ru: 'Одинаковые единые правила Göç İdaresi: покупка от $200k в открытом квартале, семья, рабочий или учёба.',
      en: 'Unified Göç İdaresi rules apply coast-wide: $200k property in open districts, family, work, or university.',
      de: 'Einheitliche Vorgaben bei Göç İdaresi: $200k-Eigentum in offenen Bezirken, Familie, Arbeit oder Studium.',
      tr: 'Göç İdaresi kriterleri aynıdır: açık mahallede 200.000 $ konut, aile, çalışma veya öğrencilik.',
    },
  },
];

// SOURCE [29.11.2026]: Актуальные основания выдачи Икамета в 2026 г. (URL: https://www.goc.gov.tr, https://digitalnomads.goturkiye.com)
export const IKAMET_PATHWAYS_2026: IkametPathway2026[] = [
  {
    id: 'ikamet-tapu',
    reliability: 'reliable',
    statusBadge: { ru: 'НАДЁЖНЫЙ ПУТЬ', en: 'HIGHEST CERTAINTY', de: 'VERLÄSSLICHSTER WEG', tr: 'EN GÜVENİLİR YOL' },
    title: {
      ru: 'ВНЖ собственника недвижимости (Taşınmaz Mal / ТАПУ)',
      en: 'Property Owner Residency (Taşınmaz Mal / TAPU)',
      de: 'Aufenthalt über Immobilieneigentum (Tapu)',
      tr: 'Taşınmaz Mal (TAPU) Üzerinden İkamet İzni',
    },
    thresholdOrRequirement: {
      ru: 'От $200 000 USD по оценке + открытый квартал (mahalle)',
      en: 'Minimum $200,000 USD appraisal + open mahalle district',
      de: 'Mind. 200.000 USD Wertgutachten + offener Stadtteil',
      tr: 'En az 200.000 USD değerleme + %20 kotası açık mahalle',
    },
    description: {
      ru: 'Жилая недвижимость (konut), купленная и оценённая минимум на $200 000 USD с подтверждением банковской валютной справки DAB, в районе ниже квоты 20% иностранцев.',
      en: 'Residential property (konut) with Tapu & official SPK appraisal of $200,000+ USD inside an open neighborhood below Turkey’s 20% foreign resident cap.',
      de: 'Wohnimmobilie (Konut) im Wert von mind. 200.000 USD laut Gutachten & Tapu in einem für Ausländer offenen Mahalle (< 20 %-Quote).',
      tr: 'Konut vasıflı taşınmazın tapu ve değerleme bedelinin en az 200.000 USD olması ve yabancı nüfus sınırı (%20) dolmamış mahallede yer alması gerekir.',
    },
    warningOrTip: {
      ru: 'До задатка сверяйте адрес в списке закрытых кварталов Фетхие, Мармариса и Каша на goc.gov.tr!',
      en: 'Verify open vs closed neighborhoods in Fethiye, Marmaris & Kaş at goc.gov.tr BEFORE signing any purchase contract!',
      de: 'Vor jedem Kauf in Fethiye, Marmaris oder Kaş zwingend die aktuelle Liste geschlossener Stadtteile prüfen!',
      tr: 'Satın alma öncesi Fethiye, Marmaris ve Kaş’taki kapalı mahalle listesini mutlaka goc.gov.tr’den kontrol edin.',
    },
  },
  {
    id: 'ikamet-family',
    reliability: 'reliable',
    statusBadge: { ru: 'НАДЁЖНЫЙ ПУТЬ', en: 'HIGH APPROVAL', de: 'SEHR SICHER', tr: 'EN YÜKSEK ONAY' },
    title: {
      ru: 'Семейный ВНЖ (Aile İkamet İzni)',
      en: 'Family Residence Permit (Aile İkamet)',
      de: 'Familien-Aufenthaltserlaubnis (Aile İkamet)',
      tr: 'Aile İkamet İzni (Yabancı Eş ve Çocuklar)',
    },
    thresholdOrRequirement: {
      ru: 'Брак с гражданином Турции или владельцем рабочего ВНЖ',
      en: 'Spouse / minor child of Turkish citizen or work-permit holder',
      de: 'Ehepartner / minderjährige Kinder türkischer Staatsbürger',
      tr: 'T.C. vatandaşının yabancı eşi / 18 yaş altı çocuğu',
    },
    description: {
      ru: 'Выдаётся супругам и несовершеннолетним детям граждан Турции либо резидентов с официальным Çalışma İzni; даёт понятный путь к дальнейшему продлению и гражданству через 3 года брака.',
      en: 'Granted to spouses and dependent children of Turkish citizens or legal work-permit holders—highest approval rate across Muğla offices.',
      de: 'Höchste Bewilligungsquote für Ehepartner und Kinder türkischer Staatsbürger oder Inhaber einer Arbeitsgenehmigung.',
      tr: 'Türk vatandaşlarının yabancı eş ve çocukları için düzenlenen en yüksek onay oranına sahip ikamet türüdür.',
    },
    warningOrTip: {
      ru: 'Свидетельство о браке/рождении должно быть легализовано апостилем и нотариально переведено на турецкий.',
      en: 'Foreign marriage and birth certificates require apostille stamps plus notarized Turkish translation.',
      de: 'Ausländische Heirats-/Geburtsurkunden benötigen Apostille und beglaubigte türkische Übersetzung.',
      tr: 'Yurt dışı evlilik/doğum belgeleri apostilli ve noter onaylı Türkçe tercümeli olmalıdır.',
    },
  },
  {
    id: 'ikamet-digital-nomad',
    reliability: 'conditional',
    statusBadge: { ru: 'СПЕЦПРОГРАММА', en: 'SPECIAL VISA TRACK', de: 'SONDERPROGRAMM', tr: 'ÖZEL VİZE PROGRAMI' },
    title: {
      ru: 'Виза цифрового кочевника (Digital Nomad Visa)',
      en: 'Turkey Digital Nomad Visa (digitalnomads.goturkiye.com)',
      de: 'Digital Nomad Visum Türkei',
      tr: 'Türkiye Dijital Göçebe Vizesi (Digital Nomad)',
    },
    thresholdOrRequirement: {
      ru: 'Доход от $3 000/мес · Возраст 21–55 · Список стран',
      en: '$3,000+ USD/mo remote income · Ages 21–55 · Eligible countries',
      de: 'Mind. 3.000 $/Monat Einkommen · 21–55 J. · Bestimmte Pässe',
      tr: 'Aylık 3.000 $+ gelir · 21–55 yaş · Uygun pasaport listesi',
    },
    description: {
      ru: 'Официальный трек для удалёнщиков 21–55 лет с доходом от $3 000/мес ($36 000/год) и дипломом вуза: сначала сертификат онлайн на GoTürkiye, затем виза в консульстве за рубежом и уже потом Икамет на 1 год.',
      en: 'Designed for remote workers aged 21–55 from eligible nations (EU, UK, US, Canada, etc.) earning $3,000+/mo: apply online at GoTürkiye, collect visa at a Turkish Consulate abroad, then finalize 1-year İkamet onshore.',
      de: 'Für Remote-Worker (21–55 J.) mit mind. 3.000 $/Monat aus berechtigten Staaten (u. a. DE, AT, CH, UK): Vorab-Zertifikat online, Visum beim Konsulat, dann 1 Jahr İkamet.',
      tr: 'Uygun ülkelerden 21–55 yaş arası, aylık en az 3.000 USD uzaktan gelire sahip profesyoneller için GoTürkiye üzerinden başvurulan vize ve ikamet yolu.',
    },
    warningOrTip: {
      ru: 'Оформляется ДО въезда в страну (через консульство на родине). Проверьте актуальный список допущенных гражданств на портале.',
      en: 'Must be initiated OUTSIDE Turkey before visiting a Turkish Consulate—check your nationality’s eligibility first.',
      de: 'Antrag startet zwingend über das türkische Konsulat außerhalb der Türkei — Länderliste vorab prüfen!',
      tr: 'Başvuru yurt dışındaki Türk konsolosluğu üzerinden başlatılır; pasaport uygunluk listesini kontrol edin.',
    },
  },
  {
    id: 'ikamet-work',
    reliability: 'conditional',
    statusBadge: { ru: 'ЧЕРЕЗ РАБОТОДАТЕЛЯ', en: 'EMPLOYER SPONSORED', de: 'MIT ARBEITSSTELLE', tr: 'İŞVEREN ÜZERİNDEN' },
    title: {
      ru: 'Рабочий ВНЖ (Çalışma İzni)',
      en: 'Work Permit & Residency (Çalışma İzni)',
      de: 'Arbeits- & Aufenthaltsgenehmigung (Çalışma İzni)',
      tr: 'Çalışma İzni (İkamet Yerine Geçer)',
    },
    thresholdOrRequirement: {
      ru: 'Оформляет турецкий работодатель или своя фирма (квота 5:1)',
      en: 'Turkish employer sponsorship (or own company hiring 5 Turkish staff)',
      de: 'Türkischer Arbeitgeber oder eigene Firma (Quote 5:1)',
      tr: 'Bakanlık onaylı işveren başvurusu (veya 5 Türk personel şartı)',
    },
    description: {
      ru: 'Разрешение от Министерства труда служит одновременно и визой, и ВНЖ. При открытии собственного бизнеса в Турции требуется нанять 5 граждан Турции на 1 иностранца.',
      en: 'Issued by the Ministry of Labor; serves simultaneously as work permit and residence card. Independent company founders must normally satisfy the 5-Turkish-employees quota.',
      de: 'Ersetzt Aufenthalts- und Arbeitsgenehmigung in einem; eigene Firmen müssen regulär fünf türkische Vollzeitkräfte pro Ausländer beschäftigen.',
      tr: 'Çalışma ve Sosyal Güvenlik Bakanlığı onaylıdır; hem çalışma hakkı hem ikamet yerine geçer.',
    },
    warningOrTip: {
      ru: 'Работа в отелях/яхтинге без официального Çalışma İzni грозит крупным штрафом и депортацией.',
      en: 'Working remotely for Turkish firms or physically at resorts without Çalışma İzni carries heavy fines & entry bans.',
      de: 'Schwarzarbeit im Tourismus zieht empfindliche Geldstrafen und Einreisesperren nach sich.',
      tr: 'Çalışma izni olmadan fiilen çalışmak hem işveren hem yabancı için para cezası ve sınır dışı sebebidir.',
    },
  },
  {
    id: 'ikamet-student',
    reliability: 'conditional',
    statusBadge: { ru: 'ОЧНАЯ УЧЁБА / TÖMER', en: 'IN-PERSON STUDY', de: 'PRÄSENZ-STUDIUM', tr: 'ÖRGÜN ÖĞRENİM' },
    title: {
      ru: 'Студенческий ВНЖ (Öğrenci İkamet İzni / TÖMER)',
      en: 'Student Permit (University or Accredited TÖMER)',
      de: 'Studenten-İkamet (Uni oder Präsenz-TÖMER)',
      tr: 'Öğrenci İkamet İzni (Üniversite / Akredite TÖMER)',
    },
    thresholdOrRequirement: {
      ru: 'Очное зачисление в вуз или аккредитованные языковые курсы',
      en: 'Official university admission or accredited in-person Turkish course',
      de: 'Immatrikulation an Uni oder anerkanntem TÖMER-Sprachkurs',
      tr: 'YÖK onaylı üniversite veya akredite resmî TÖMER kaydı',
    },
    description: {
      ru: 'Работает при поступлении в турецкий университет (например, университет Муглы MSKÜ) или на очные аккредитованные языковые курсы TÖMER.',
      en: 'Valid for enrolled university students (such as Muğla Sıtkı Koçman University) or state-recognized in-person TÖMER language schools.',
      de: 'Verfügbar bei regulärem Studium (z. B. Universität Muğla) oder anerkannten Präsenz-Sprachkursen wie TÖMER.',
      tr: 'Muğla Sıtkı Koçman Üniversitesi (MSKÜ) gibi kurumlar veya akredite örgün TÖMER kursları üzerinden alınır.',
    },
    warningOrTip: {
      ru: 'Дешёвые онлайн-курсы ради «справки для ВНЖ» больше не принимаются и ведут к отказу.',
      en: 'Cheap online-only language certificates no longer qualify—attendance is checked.',
      de: 'Reine Online-Zertifikate werden bei der Prüfung abgelehnt.',
      tr: 'Sadece kâğıt üzerinde online kurs kayıtları kabul edilmemektedir.',
    },
  },
  {
    id: 'ikamet-touristic-rental',
    reliability: 'high_risk',
    statusBadge: { ru: 'ВЫСОКИЙ РИСК ОТКАЗА', en: 'HIGH REJECTION RISK', de: 'SEHR HOHES ABLEHNUNGSRISIKO', tr: 'İLK BAŞVURUDA YÜKSEK RET' },
    title: {
      ru: 'Первичный туристический ВНЖ по аренде (Kısa Dönem)',
      en: 'First-Time Touristic Residency via Rental Lease',
      de: 'Erstantrag Touristen-İkamet auf Mietvertrag',
      tr: 'Kira Kontratıyla İlk Kez Turistik İkamet',
    },
    thresholdOrRequirement: {
      ru: 'Нотариальный договор + строгая проверка обоснования цели',
      en: 'Notarized lease + heavy scrutiny (routine rejections since 2023–2026)',
      de: 'Seit 2023–2026 landesweit massenhafte Ablehnung von Erstanträgen',
      tr: '2023–2026 pratiğinde ilk başvurularda çok yüksek ret oranı',
    },
    description: {
      ru: 'С 2023 по 2026 год миграционные офисы Фетхие, Мармариса и всей Турции массово отказывают в ПЕРВИЧНОМ туристическом Икамете по договору аренды (продления старых ВНЖ проходят проще, чем первичная подача).',
      en: 'Between 2023 and 2026, Göç İdaresi offices across Muğla have routinely denied first-time touristic permits backed solely by an apartment lease (renewals remain more flexible than brand-new requests).',
      de: 'Erstanträge rein auf Mietvertrag werden seit 2023–2026 fast durchgehend abgelehnt; Verlängerungen alter Genehmigungen haben teils bessere Chancen.',
      tr: 'Sadece kira sözleşmesine dayalı ilk kez yapılan turistik ikamet başvurularında ret oranı son derece yüksektir; buna güvenerek yıllık kontrat imzalamak risklidir.',
    },
    warningOrTip: {
      ru: 'Никогда не подписывайте годовую аренду с предоплатой за год, рассчитывая на «лёгкий ВНЖ по аренде»!',
      en: 'Never prepay 12 months’ rent assuming an easy tourist rental İkamet approval.',
      de: 'Zahlen Sie niemals eine Jahresmiete im Voraus in der Hoffnung auf ein Miet-İkamet!',
      tr: 'Kesin ikamet çıkacağı varsayımıyla peşin yıllık kira ödemesi yapmayın.',
    },
  },
];

export const IKAMET_CHECKLIST_ITEMS: IkametChecklistItem[] = [
  {
    id: 'chk-passport',
    title: {
      ru: '1. Загранпаспорт (запас +60 дней к сроку ВНЖ)',
      en: '1. Physical Passport (+60 Days Validity Buffer)',
      de: '1. Reisepass (+60 Tage über İkamet-Ende hinaus gültig)',
      tr: '1. Pasaport (Talep edilen süreden +60 gün uzun)',
    },
    detail: {
      ru: 'Копии страниц с фото и последним въездным штампом в Турцию (гражданам ЕС нужен именно паспорт, а не ID-карта).',
      en: 'Original passport plus copy of photo page & latest Turkish entry stamp (EU national ID cards cannot be used).',
      de: 'Original-Reisepass plus Kopie von Fotoseite und letztem Einreisestempel.',
      tr: 'Aslı ile birlikte fotoğraflı sayfa ve son giriş mührü fotokopisi.',
    },
  },
  {
    id: 'chk-photo',
    title: {
      ru: '2. 4 биометрических фото (5×6 см, белый фон)',
      en: '2. 4 Biometric Photos (Turkish 5×6 cm White Background)',
      de: '2. 4 biometrische Passfotos (türkisches Format 5×6 cm)',
      tr: '2. 4 Adet Biyometrik Fotoğraf (Beyaz Fon)',
    },
    detail: {
      ru: 'Лучше сделать прямо в фотосалоне Фетхие или Даламана за 5 минут (там сразу дают и файл для анкеты e-ikamet).',
      en: 'Quickest to get snapped at any Fethiye/Dalaman photo shop—they email the exact digital file for e-ikamet too.',
      de: 'Am besten direkt im türkischen Fotoshop machen lassen (inkl. digitaler Datei für das Online-Formular).',
      tr: 'İlçe merkezindeki fotoğrafçılardan e-ikamet yüklemesine uygun dijital kopyasıyla 5 dakikada alınır.',
    },
  },
  {
    id: 'chk-tax-id',
    title: {
      ru: '3. Турецкий ИНН (Potansiyel Vergi Numarası)',
      en: '3. Turkish Tax Number (Vergi Numarası)',
      de: '3. Türkische Steuernummer (Vergi Numarası)',
      tr: '3. Potansiyel Vergi Kimlik Numarası',
    },
    detail: {
      ru: 'Бесплатно оформляется онлайн за 5 минут на официальном сайте налоговой ivd.gib.gov.tr — нужен и для оплаты пошлин, и для банка.',
      en: 'Generated free in 5 minutes online via official tax portal ivd.gib.gov.tr; required for paying permit fees & opening bank accounts.',
      de: 'Kostenlos in 5 Min. online unter ivd.gib.gov.tr beantragbar — nötig für Gebühren und Bankkonto.',
      tr: 'ivd.gib.gov.tr adresinden ücretsiz olarak birkaç dakikada çıkarılır.',
    },
  },
  {
    id: 'chk-insurance',
    title: {
      ru: '4. Частная турецкая медстраховка (Özel Sağlık Sigortası)',
      en: '4. Turkish İkamet Health Insurance (Özel Sağlık Sigortası)',
      de: '4. Türkische İkamet-Krankenversicherung (Özel Sağlık)',
      tr: '4. Yabancılar İçin Özel Sağlık Sigortası',
    },
    detail: {
      ru: 'Иностранная туристическая страховка НЕ подходит — полис должен быть турецкой компании с пометкой соответствия закону об Икамете.',
      en: 'Home-country travel policies are rejected! Must be issued by a Turkish insurer covering statutory İkamet coverage tables.',
      de: 'Auslandsreiseversicherungen werden abgelehnt — erforderlich ist eine spezielle türkische İkamet-Police.',
      tr: 'Yurt dışı seyahat sigortaları geçmez; ikamet şartlarını karşılayan yerli özel sağlık poliçesi şarttır.',
    },
  },
  {
    id: 'chk-address',
    title: {
      ru: '5. Адрес: ТАПУ или нотариальный договор + Numarataj',
      en: '5. Address Proof: TAPU or Notarized Lease + Numarataj',
      de: '5. Adressnachweis: Tapu oder notarieller Mietvertrag + Numarataj',
      tr: '5. Adres Belgesi: TAPU veya Noterli Kira Kontratı + Numarataj',
    },
    detail: {
      ru: 'При аренде — нотариально заверенный договор с собственником (плюс справка Numarataj и зачастую DASK/счета). При собственности — ТАПУ + свежий адресный документ.',
      en: 'Renters need a Turkish notarized lease signed alongside the landlord + municipal Numarataj; owners provide TAPU + DASK.',
      de: 'Bei Miete notarieller Vertrag samt Vermieter-Unterschrift + Numarataj; bei Kauf Tapu + DASK.',
      tr: 'Kirada noter onaylı sözleşme ve ev sahibi taahhüdü; mülkte TAPU, DASK ve numarataj belgesi istenir.',
    },
  },
  {
    id: 'chk-receipts',
    title: {
      ru: '6. Выписка о доходах и квитанции пошлин (Harç ve Kart Bedeli)',
      en: '6. Financial Proof & State Fee Receipts (Harç + Card Fee)',
      de: '6. Einkommens-/Rentennachweis & Gebührenquittung (Harç)',
      tr: '6. Gelir Beyanı ve Harç / Kart Bedeli Dekontları',
    },
    detail: {
      ru: 'Госпошлина и пластиковая карта оплачиваются строго через госбанки или ivd.gib.gov.tr по коду из анкеты e-ikamet (оригиналы чеков с печатью приносятся на Randevu).',
      en: 'State fees & card production charges pay directly at Ziraat/Halkbank or ivd.gib.gov.tr using the serial code from e-ikamet.',
      de: 'Gebühren direkt bei Ziraat/Halkbank oder über ivd.gib.gov.tr zahlen und Quittung zum Termin mitnehmen.',
      tr: 'Başvuru sonrası tahakkuk numarasıyla kamu bankalarından veya ivd.gib.gov.tr’den ödenen dekontlar randevuya götürülür.',
    },
  },
];

export const RELOCATION_ESSENTIALS: RelocationEssentialCard[] = [
  {
    id: 'rel-bank',
    badge: { ru: 'БАНК И СЧЕТА', en: 'BANKING', de: 'BANKKONTO', tr: 'BANKACILIK' },
    title: {
      ru: 'Открытие счёта в банке (Ziraat, VakıfBank, DenizBank)',
      en: 'Opening a Turkish Bank Account for Utilities',
      de: 'Bankkonto für Strom, Wasser & Internet eröffnen',
      tr: 'Fatura ve Abonelikler İçin Banka Hesabı',
    },
    description: {
      ru: 'Для оплаты электричества (AYDEM), воды (MUSKİ) и интернета нужен счёт. Без готового ВНЖ условия зависят от конкретного отделения и часто требуют депозит.',
      en: 'Needed for AYDEM electricity, MUSKİ water, and home fiber. Before your İkamet card arrives, branches vary widely and often require a refundable blocked deposit.',
      de: 'Wichtig für Strom (AYDEM), Wasser (MUSKİ) und Glasfaser. Ohne İkamet verlangen Filialen oft eine Kautionshinterlegung.',
      tr: 'AYDEM, MUSKİ ve internet abonelikleri için gerekir; ikamet çıkmadan önce şubeye göre bloke mevduat şartı uygulanabilir.',
    },
    linkHref: '/articles/banking-system-and-opening-an-account',
    linkLabel: { ru: 'Банки и открытие счёта →', en: 'Turkish Banking Guide →', de: 'Bankensystem Türkei →', tr: 'Bankacılık Rehberi →' },
  },
  {
    id: 'rel-imei',
    badge: { ru: 'НАЛОГ 54 258 ₺', en: '54,258 ₺ TAX', de: '54.258 ₺ STEUER', tr: '54.258 ₺ HARÇ' },
    title: {
      ru: 'Телефон, правило 120+120 дней и IMEI',
      en: 'Smartphones, Dual-SIM 240 Days & 54,258 ₺ IMEI Fee',
      de: 'Smartphones, 120+120-Tage-Frist & 54.258 ₺ Steuer',
      tr: 'Telefon 120+120 Gün Kuralı ve 54.258 ₺ IMEI Harcı',
    },
    description: {
      ru: 'Иностранный аппарат с турецкой SIM работает 120 дней на слот (до 240 на Dual-SIM). Постоянная регистрация в 2026 году стоит 54 258 ₺ (~970 €) — проще купить недорогой местный смартфон.',
      en: 'Imported phones lock after 120 days per slot (240 days Dual-SIM). Registering via e-Devlet in 2026 runs 54,258 ₺ (~€970)—nearly all expats grab a cheap Turkish phone instead.',
      de: 'Ausländische Handys sperren nach 120 Tagen pro Slot. Statt 54.258 ₺ (~970 €) Steuer kaufen fast alle Residenten ein einfaches türkisches Zweithandy.',
      tr: '2026 kayıt harcı 54.258 ₺ olduğu için taşınanların çoğu içeriden uygun fiyatlı yerli kayıtlı bir telefon almaktadır.',
    },
    linkHref: '/articles/mobile-connection-and-internet-sim-cards',
    linkLabel: { ru: 'Калькулятор 120 дней IMEI →', en: 'IMEI & SIM Guide →', de: 'Mobilfunk & IMEI →', tr: 'Mobil & IMEI Rehberi →' },
  },
  {
    id: 'rel-realestate',
    badge: { ru: 'ЗАКОН № 7464', en: 'LAW NO. 7464', de: 'GESETZ NR. 7464', tr: '7464 SAYILI KANUN' },
    title: {
      ru: 'Покупка жилья, долгосрочная аренда и запрет субаренды',
      en: 'Buying Property, Long Leases & Short-Rental Rules',
      de: 'Immobilienkauf, Miete & Airbnb-Regeln',
      tr: 'Konut Alımı, Uzun Dönem Kira ve 7464 Sayılı Kanun',
    },
    description: {
      ru: 'Закон № 7464 жёстко регулирует посуточную сдачу до 100 дней. При покупке жилья под ВНЖ обязательны оценка, налог на ТАПУ 4% и проверка открытого квартала.',
      en: 'Law No. 7464 strictly regulates rentals under 100 days. Buying for residency requires $200k+ appraisal, 4% Tapu transfer tax, and open-district status.',
      de: 'Gesetz Nr. 7464 reguliert Kurzzeitvermietung unter 100 Tagen streng. Beim Kauf für İkamet fallen 4 % Tapu-Steuer an.',
      tr: '100 gün altı kiralamalar sıkı izne tabidir; konut alımında %4 tapu harcı ve 200.000 $ değerleme şartı bulunur.',
    },
    linkHref: '/articles/real-estate',
    linkLabel: { ru: 'Недвижимость в регионе →', en: 'Real Estate Guide →', de: 'Immobilien-Guide →', tr: 'Emlak Rehberi →' },
  },
  {
    id: 'rel-schools',
    badge: { ru: 'ШКОЛЫ И ЯЗЫК', en: 'SCHOOLS & TÖMER', de: 'SCHULEN & SPRACHE', tr: 'OKULLAR & TÖMER' },
    title: {
      ru: 'Школы Фетхие, Мармариса и курсы TÖMER',
      en: 'Schools, Colleges & Language Community',
      de: 'Schulen, Kindergärten & Expat-Community',
      tr: 'Devlet/Özel Okullar ve TÖMER Kursları',
    },
    description: {
      ru: 'С действующим Икаметом дети иностранцев принимаются в государственные школы бесплатно; есть также сильные частные колледжи с английским уклоном и развитое международное комьюнити в Фетхие, Дальяне и Каше.',
      en: 'Children with İkamet access free Turkish public schools alongside bilingual private colleges in Fethiye & Marmaris, plus large expat communities.',
      de: 'Mit gültigem İkamet stehen staatliche Schulen gratis offen; daneben gibt es englisch-bilinguale Privatschulen und große Communities.',
      tr: 'Geçerli ikametle devlet okullarına ücretsiz kayıt hakkı ve Fethiye/Marmaris’te çift dilli özel kolej seçenekleri mevcuttur.',
    },
    linkHref: '/articles/education-schools-and-language-courses',
    linkLabel: { ru: 'Образование и курсы →', en: 'Schools & Language Guide →', de: 'Schulen & Kurse →', tr: 'Eğitim Rehberi →' },
  },
];

export const RESIDENCY_FAQS: ResidencyFaq[] = [
  {
    id: 'faq-rental-ikamet',
    question: {
      ru: 'Реально ли в 2026 году получить первый ВНЖ просто по договору аренды квартиры?',
      en: 'Can I realistically get a first-time tourist İkamet just by renting an apartment in 2026?',
      de: 'Bekommt man 2026 noch ein erstes Touristen-İkamet nur über einen Mietvertrag?',
      tr: '2026 yılında sadece ev kiralayarak ilk kez turistik ikamet almak mümkün mü?',
    },
    answer: {
      ru: 'На практике почти нет. Хотя формально пункт закона остаётся, миграционные отделения в Фетхие, Мармарисе и по всей стране с 2023–2026 гг. массово отклоняют первичные туристические заявки по аренде (легче одобряют только продления тем, кто уже жил по старому ВНЖ). Не планируйте переезд, рассчитывая только на аренду.',
      en: 'Almost never for first-time applicants. While still selectable online, coastal Göç İdaresi offices have overwhelmingly rejected new rental-only tourist İkamets from 2023 into 2026 (existing permit holders stand a better chance at renewal). Rely on TAPU ($200k+), family, work, Digital Nomad, or accredited TÖMER routes instead.',
      de: 'Für Erstantragsteller praktisch kaum noch: Die Behörden lehnen neue Miet-İkamets fast durchgehend ab. Planen Sie sicherer über Eigentum ($200k), Familie, Arbeit, Digital Nomad Visum oder Präsenz-TÖMER.',
      tr: 'İlk başvurularda onay ihtimali oldukça düşüktür (önceki ikameti uzatmalarda daha esnek olunabilse de yeni başvurularda çoğu dosya reddedilmektedir). 200.000 $ konut, aile, çalışma veya örgün TÖMER yolları çok daha güvenlidir.',
    },
  },
  {
    id: 'faq-200k-tapu',
    question: {
      ru: 'Как работает порог $200 000 USD по ТАПУ и что такое «открытый район»?',
      en: 'How do the $200,000 USD TAPU threshold and "open mahalle" quota work?',
      de: 'Wie funktionieren die 200.000-USD-Grenze beim Kauf und die „offenen Bezirke“?',
      tr: '200.000 USD TAPU şartı ve %20 kapalı mahalle kuralı nasıl çalışır?',
    },
    answer: {
      ru: 'Чтобы получить ВНЖ собственника (Taşınmaz Mal), квартира или вилла должна иметь жилой статус (konut), официальную оценку и стоимость в ТАПУ не ниже $200 000 USD, а также находиться в квартале (mahalle), где доля иностранцев не превышает установленный лимит 20%. В ряде туристических кварталов Фетхие, Мармариса и Каша выдача первичных ВНЖ закрыта — проверяйте список на goc.gov.tr до сделки.',
      en: 'Your residential property (konut) must hold an official appraisal & TAPU deed value of at least $200,000 USD AND sit in a mahalle where foreign residents remain under Turkey’s 20% cap. Several popular neighborhoods in Fethiye, Marmaris, and Kaş are closed—check goc.gov.tr before paying a deposit.',
      de: 'Ihre Wohnimmobilie (Konut) muss mind. 200.000 USD laut Gutachten & Tapu kosten UND in einem offenen Mahalle liegen (< 20 % Ausländeranteil). Prüfen Sie die Sperrliste auf goc.gov.tr vor dem Notar.',
      tr: 'Konutun SPK değerlemesi ve tapu bedeli en az 200.000 USD olmalı ve yabancı oranı %20 sınırını aşmamış açık bir mahallede bulunmalıdır.',
    },
  },
  {
    id: 'faq-fake-sites',
    question: {
      ru: 'Почему важно подаваться только на e-ikamet.goc.gov.tr и как не попасть к мошенникам?',
      en: 'How do I avoid fake visa agencies when filing online?',
      de: 'Wie erkenne ich das echte Portal e-ikamet.goc.gov.tr und meide Fake-Seiten?',
      tr: 'Başvurularda sahte danışmanlık sitelerinden nasıl korunurum?',
    },
    answer: {
      ru: 'Единственный официальный портал Миграционной службы Турции заканчивается на .gov.tr — https://e-ikamet.goc.gov.tr/. В поиске Google часто крутятся платные рекламные сайты-посредники с похожим дизайном, которые берут €100–300 за бесплатную анкету и навязывают неверные полисы.',
      en: 'Turkey’s sole official portal is https://e-ikamet.goc.gov.tr/ (always verify the .gov.tr domain!). Sponsored search ads often mimic government logos and charge €100–300 to fill out the same free form.',
      de: 'Die einzige offizielle Regierungsseite endet auf .gov.tr: https://e-ikamet.goc.gov.tr/. Ignorieren Sie bezahlte Google-Anzeigen von Vermittlern mit verwechselbar ähnlicher Optik.',
      tr: 'Resmi başvuru yalnızca https://e-ikamet.goc.gov.tr/ adresinden ücretsiz doldurulur; arama reklamlarındaki benzer isimli özel aracı sitelere itibar etmeyin.',
    },
  },
  {
    id: 'faq-digital-nomad',
    question: {
      ru: 'Кто может оформить визу цифрового кочевника (Digital Nomad Visa) в Турцию?',
      en: 'Who qualifies for Turkey’s Digital Nomad Visa program?',
      de: 'Wer erfüllt die Kriterien für das türkische Digital Nomad Visum?',
      tr: 'Türkiye Dijital Göçebe Vizesi kimler için uygundur?',
    },
    answer: {
      ru: 'Удалённые специалисты в возрасте 21–55 лет с высшим образованием, доходом от $3 000 USD/мес ($36 000/год) и гражданством стран из утверждённого списка GoTürkiye (большинство стран ЕС, Великобритания, США, Канада и др.; список уточняйте на digitalnomads.goturkiye.com). Оформляется до въезда через консульство.',
      en: 'Remote employees/freelancers aged 21–55 with a university degree, $3,000+/month ($36,000/yr) income, and an eligible passport listed on digitalnomads.goturkiye.com (EU, EEA, UK, US, Canada, etc.). Certificate + consular visa must be obtained abroad before entering Turkey for the İkamet.',
      de: 'Remote-Worker (21–55 Jahre) mit Hochschulabschluss, mind. 3.000 $ Monatseinkommen und passendem Pass (u. a. DE, AT, CH, UK, USA) laut digitalnomads.goturkiye.com.',
      tr: '21–55 yaş arası, üniversite mezunu, aylık en az 3.000 USD gelir belgeleyen ve listedeki pasaportlara sahip uzaktan çalışanlar yurt dışı konsoloslukları üzerinden başvurabilir.',
    },
  },
  {
    id: 'faq-eu-id',
    question: {
      ru: 'Можно ли гражданам Германии или Австрии оформить ВНЖ по пластиковому Personalausweis?',
      en: 'Can German or Austrian citizens apply for an İkamet using a national ID card instead of a passport?',
      de: 'Können Deutsche oder Österreicher das İkamet mit dem Personalausweis beantragen?',
      tr: 'Almanya veya Avusturya vatandaşları kimlik kartıyla (Personalausweis) İkamet alabilir mi?',
    },
    answer: {
      ru: 'Нет. Хотя для обычной туристической поездки до 90 дней гражданам ФРГ разрешён въезд по Personalausweis, система e-ikamet и полисы медстраховки принимают ТОЛЬКО физический загранпаспорт (Reisepass), действительный минимум на 60 дней дольше срока ВНЖ.',
      en: 'No. While German national ID cards permit short tourist stays, e-ikamet registration, Turkish health insurance, and tax IDs strictly require a physical passport valid 60+ days past the permit end date.',
      de: 'Nein! Auch wenn der Personalausweis für Urlaubsreisen bis 90 Tage genügt, erfordert jeder İkamet-Antrag zwingend einen Reisepass (mind. 60 Tage Restlaufzeit nach İkamet-Ende).',
      tr: 'Hayır; kısa turistik girişlerde kimlik geçse de İkamet, özel sağlık sigortası ve vergi işlemleri için mutlaka geçerli pasaport gereklidir.',
    },
  },
];

export function resolveResidencyLocale(raw?: string): LocaleCode {
  return ['ru', 'en', 'de', 'tr'].includes(raw || '') ? (raw as LocaleCode) : 'en';
}
