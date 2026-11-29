import type {
  CarrierCompareRow,
  ConnectivityFaq,
  LocaleCode,
  PreFlightStep,
  TelecomPhrase,
  WifiSpotItem,
} from './types';

// SOURCE [29.11.2026]: Госпошлина за регистрацию IMEI в Турции в 2026 г. — 54 258 TRY (~970 EUR), 120+120 дней BTK (URL: https://www.tahanci.av.tr, https://www.istanbulnomads.com)
export const IMEI_TAX_2026_TRY = 54258;
export const IMEI_TAX_2026_EUR_APPROX = 970;
export const LOCAL_HOTSPOT_PHONE_TRY = '6 000–12 000 ₺';

// SOURCE [29.11.2026]: Блокировка зарубежных travel-eSIM приложений регулятором BTK с турецких IP, 240-минутный DLM Free Wi-Fi и тарифы в городе vs DLM (URL: https://www.roamiapp.com, https://www.dalamanairport.aero, https://www.turkcell.com.tr)
export const PRE_FLIGHT_STEPS: PreFlightStep[] = [
  {
    id: 'step-home-esim',
    stepNumber: 1,
    whereBadge: {
      ru: 'ДОМА ДО ВЫЛЕТА',
      en: 'AT HOME BEFORE FLYING',
      de: 'ZU HAUSE VOR ABFLUG',
      tr: 'UÇUŞTAN ÖNCE EVDE',
    },
    title: {
      ru: 'Купите и установите профиль travel-eSIM заранее',
      en: 'Buy & Download Your Travel eSIM Before Boarding',
      de: 'Reise-eSIM noch vor dem Abflug kaufen & installieren',
      tr: 'Yurt Dışı Travel eSIM Profilini Uçmadan Önce İndirin',
    },
    description: {
      ru: 'Турецкий регулятор BTK заблокировал сайты и приложения многих зарубежных провайдеров (Airalo, Holafly, Saily, Nomad) с турецких IP-адресов. Скачайте eSIM на домашнем Wi-Fi — после посадки в Даламане уже установленный профиль сам подключится к сети.',
      en: 'Regulator BTK blocks Turkish IP access to popular foreign eSIM portals/apps (Airalo, Holafly, Saily, Nomad). Download the profile over home Wi-Fi—once you land in Dalaman, pre-installed eSIMs roam onto Turkish towers seamlessly.',
      de: 'Die Behörde BTK sperrt türkische IPs für Apps/Websites wie Airalo, Holafly oder Saily. Laden Sie das Profil unbedingt zu Hause — ein bereits installiertes eSIM-Profil bucht sich nach der Landung problemlos ein.',
      tr: 'BTK düzenlemeleri nedeniyle yabancı travel-eSIM uygulamalarına Türk IP’sinden erişim kapalıdır; profili mutlaka Türkiye’ye inmeden önce yükleyin.',
    },
  },
  {
    id: 'step-plane-roaming',
    stepNumber: 2,
    whereBadge: {
      ru: 'В САМОЛЁТЕ ПЕРЕД ПОСАДКОЙ',
      en: 'ON THE PLANE BEFORE LANDING',
      de: 'IM FLUGZEUG VOR LANDUNG',
      tr: 'İNİŞTEN ÖNCE UÇAKTA',
    },
    title: {
      ru: 'Отключите роуминг данных на основной домашней SIM',
      en: 'Turn Off Data Roaming on Your Home Primary SIM',
      de: 'Daten-Roaming der Haupt-SIM konsequent ausschalten',
      tr: 'Ana Hattınızda Yurt Dışı Veri Dolaşımını Kapatın',
    },
    description: {
      ru: 'Критично для жителей ЕС и DACH: Турция НЕ входит в зону бесплатного EU-роуминга! Даже пара мегабайт фоновых уведомлений сразу после посадки может списать 10–30 € со счёта домашнего оператора.',
      en: 'Crucial for UK/EU travelers: Turkey sits OUTSIDE EU "Roam Like at Home" zones. Even brief background updates on landing can trigger steep daily roaming bundles.',
      de: 'Wichtig für DACH-Urlauber: Die Türkei liegt NICHT im EU-Roaming! Ohne Abschaltung drohen durch Hintergrund-Updates sofort zweistellige Roaming-Gebühren.',
      tr: 'Avrupa/yurt dışı hat sahipleri için Türkiye AB roaming alanı dışındadır; yanlışlıkla açılan mobil veri yüksek fatura çıkarabilir.',
    },
  },
  {
    id: 'step-dlm-wifi',
    stepNumber: 3,
    whereBadge: {
      ru: 'В ЗАЛЕ ПРИЛЁТА DLM',
      en: 'AT DALAMAN TERMINAL (DLM)',
      de: 'AM FLUGHAFEN DALAMAN (DLM)',
      tr: 'DALAMAN TERMİNALİNDE (DLM)',
    },
    title: {
      ru: 'Используйте 240 мин DLM Free Wi-Fi вместо стоек за 45–60 €',
      en: 'Use Free 240-Min DLM Wi-Fi & Walk Past €45–60 Kiosks',
      de: '240 Min. Gratis-WLAN nutzen & 45–60-€-Stände umgehen',
      tr: '45–60 €’luk Stantlar Yerine 240 Dk Ücretsiz DLM Wi-Fi Kullanın',
    },
    description: {
      ru: 'Если не успели поставить eSIM — не покупайте физическую SIM прямо в терминале DLM с наценкой 2–3×. Получите код на белом паспортном киоске (240 мин бесплатного Wi-Fi без SMS-роуминга), сядьте в MUTTAŞ и доедьте до салона в городе.',
      en: 'Arrived without eSIM? Skip arrivals SIM kiosks charging €45–60. Scan your passport at DLM’s white kiosk for 240 free minutes of Wi-Fi (no roaming SMS required), catch your bus, and buy at normal town prices.',
      de: 'Scannen Sie am weißen Pass-Kiosk im Terminal Ihren Pass für 240 Min. Gratis-WLAN (ohne SMS) und meiden Sie die überteuerten Terminal-SIM-Stände.',
      tr: 'Acil değilse DLM gelen yolcu salonundaki yüksek kârlı stantlar yerine pasaport okutmalı ücretsiz 240 dakikalık DLM Wi-Fi ile şehre geçin.',
    },
  },
  {
    id: 'step-city-shop',
    stepNumber: 4,
    whereBadge: {
      ru: 'В ЦЕНТРЕ ГОРОДА',
      en: 'DOWNTOWN CARRIER STORE',
      de: 'OFFIZIELLER STADTSHOP',
      tr: 'İLÇE MERKEZİ BAYİİ',
    },
    title: {
      ru: 'Оформляйте местную SIM с оригиналом паспорта за 1 000–1 800 ₺',
      en: 'Register Physical Tourist SIM With Original Passport (~1,000–1,800 ₺)',
      de: 'Touristen-SIM mit Original-Reisepass für ca. 1.000–1.800 ₺',
      tr: 'Resmi Bayiden Orijinal Pasaportla 1.000–1.800 ₺’ye Hat Çıkarın',
    },
    description: {
      ru: 'Для местной SIM обязательно нужен физический оригинал загранпаспорта (копии и пластиковые ID-карты часто отклоняют). Всегда спрашивайте итоговую сумму «включая саму SIM-карту и активацию».',
      en: 'Always carry your original physical passport (photocopies and EU national ID cards are routinely declined). Confirm total price including line registration tax before paying.',
      de: 'Bringen Sie zwingend Ihren physischen Reisepass mit (Personalausweis reicht oft technisch nicht) und fragen Sie nach dem Komplettpreis inkl. Aktivierung.',
      tr: 'Yabancı misafirler için fotokopi değil orijinal pasaport gereklidir; ödeme öncesi hat ve aktivasyon dahil toplam tutarı teyit edin.',
    },
  },
];

// SOURCE [29.11.2026]: Сравнение городских туристических тарифов Turkcell (~1800 TRY), Vodafone (~1100-1600 TRY), Türk Telekom (~1000-1300 TRY) и аэропортовых стоек (45-60 EUR) (URL: https://www.turkcell.com.tr, https://www.vodafone.com.tr, https://www.traveltomtom.net)
export const CARRIER_COMPARISON_2026: CarrierCompareRow[] = [
  {
    id: 'turkcell',
    tier: 'best',
    name: 'Turkcell (городской салон)',
    cityPriceTry: '~1 800 ₺',
    cityPriceEur: '~32–42 €',
    mountainSignal: {
      ru: '★★★★★ Лидер: Ликийская тропа, Фаралья, Датча, Сарсала',
      en: '★★★★★ Best: Lycian Way, Faralya, Datça & Sarsala',
      de: '★★★★★ Testsieger: Lykischer Weg, Faralya, Datça & Buchten',
      tr: '★★★★★ En Güçlü: Faralya, Knidos, Sarsala, Likya Yolu',
    },
    cityCoverage: {
      ru: 'Отличный 4G/LTE везде + лучшая отдача для Zoom',
      en: 'Top-tier urban & rural 4G/LTE speed; best for video calls',
      de: 'Schnellstes 4G/LTE in Orten & ideal als Zoom-Hotspot',
      tr: 'Şehir içi ve dışı en stabil 4G/LTE; uzaktan çalışma için en iyisi',
    },
    verdict: {
      ru: 'Стоит небольшой переплаты, если вы за рулём, ходите в горы, плаваете в уединённые бухты или работаете онлайн.',
      en: 'Worth the modest premium if driving mountain curves, hiking trails, sailing coves, or working remotely.',
      de: 'Lohnt den kleinen Aufpreis für Mietwagenfahrer, Wanderer, Segler und Homeoffice.',
      tr: 'Araçla koylara gidecek, yürüyüş yapacak veya görüntülü toplantıya girecekler için açık ara birinci tercih.',
    },
  },
  {
    id: 'vodafone',
    tier: 'balanced',
    name: 'Vodafone TR (городской салон)',
    cityPriceTry: '1 100–1 600 ₺',
    cityPriceEur: '~25–38 €',
    mountainSignal: {
      ru: '★★★★☆ Хорошо на трассе D400, в посёлках слабее Turkcell',
      en: '★★★★☆ Good along D400 & resorts; slightly softer in deep coves',
      de: '★★★★☆ Gut entlang D400 & Zentren; in tiefen Buchten etwas schwächer',
      tr: '★★★★☆ D400 ve merkezlerde güçlü; sarp koylarda yer yer düşer',
    },
    cityCoverage: {
      ru: 'Сильный сигнал в Даламане, Фетхие, Олюденизе, Мармарисе, Каше',
      en: 'Strong signal in Dalaman, Fethiye, Ölüdeniz, Marmaris & Kaş',
      de: 'Starker Empfang in Dalaman, Fethiye, Ölüdeniz, Marmaris & Kaş',
      tr: 'Dalaman, Fethiye, Çalış, İçmeler ve Kaş merkezde çok dengeli',
    },
    verdict: {
      ru: 'Отличный баланс цены и качества, если ваш отдых проходит преимущественно на основных курортах.',
      en: 'Sweet-spot value if staying primarily around established coastal towns and beach strips.',
      de: 'Gutes Preis-Leistungs-Verhältnis für klassischen Badeurlaub in den Hauptorten.',
      tr: 'Yerleşik tatil beldelerinde fiyat-performans dengesi arayanlar için çok uygundur.',
    },
  },
  {
    id: 'turk-telekom',
    tier: 'budget',
    name: 'Türk Telekom (городской салон)',
    cityPriceTry: '1 000–1 300 ₺',
    cityPriceEur: '~23–30 €',
    mountainSignal: {
      ru: '★★★☆☆ Пропадает в каньонах и уединённых бухтах раньше других',
      en: '★★★☆☆ Drops first in limestone gorges & isolated peninsulas',
      de: '★★★☆☆ Verliert in Schluchten & Bergdörfern am schnellsten Netz',
      tr: '★★★☆☆ Kanyonlarda ve dağlık koylarda sinyali daha erken düşebilir',
    },
    cityCoverage: {
      ru: 'Уверенная работа в городах и вдоль главных проспектов',
      en: 'Reliable inside downtowns and main beachfront avenues',
      de: 'Solide in Stadtzentren und entlang der Hauptstraßen',
      tr: 'İlçe merkezlerinde ve ana caddelerde sorunsuz çalışır',
    },
    verdict: {
      ru: 'Бюджетный выбор строго для города (Даламан, Фетхие, Мармарис) без горного треккинга и диких бухт.',
      en: 'Lowest-cost town option if you mostly stay inside urban resorts.',
      de: 'Preiswerteste Option für reine Städtereisen ohne Wanderungen oder einsame Buchten.',
      tr: 'Sadece şehir merkezi ağırlıklı tatil için en ekonomik alternatif.',
    },
  },
  {
    id: 'dlm-kiosk',
    tier: 'markup',
    name: 'Стойки дилеров в зале прилёта DLM',
    cityPriceTry: '2 500–3 400+ ₺',
    cityPriceEur: '45–60 €',
    mountainSignal: {
      ru: 'Зависит от оператора на упаковке',
      en: 'Same underlying network as town stores',
      de: 'Identisches Netz wie im Stadtladen',
      tr: 'Şehir içi mağazayla aynı baz istasyonları',
    },
    cityCoverage: {
      ru: 'Наценка аэропорта ×1.5–2 за выдачу прямо у багажной ленты',
      en: 'Airport concession markup 1.5–2× higher than town counters',
      de: 'Flughafen-Aufschlag 50–100 % höher als im Ortszentrum',
      tr: 'Havalimanı kira ve bayi marjı nedeniyle şehir merkezinin 1,5–2 katı fiyat',
    },
    verdict: {
      ru: 'Брать только если интернет нужен прямо у выхода и вы не успели поставить eSIM дома.',
      en: 'Only use if you urgently need a +90 number the instant you step off baggage reclaim.',
      de: 'Nur im echten Notfall kaufen — sonst mit Gratis-WLAN bis in die Stadt fahren.',
      tr: 'Acil telefon hattı şart değilse terminaldeki 240 dk Wi-Fi ile ilçe merkezine geçmek çok daha kârlıdır.',
    },
  },
];

export const WIFI_AND_REMOTE_SPOTS: WifiSpotItem[] = [
  {
    id: 'wifi-dlm',
    badge: { ru: 'АЭРОПОРТ DLM', en: 'DLM TERMINAL', de: 'FLUGHAFEN DLM', tr: 'DLM TERMİNALİ' },
    title: {
      ru: 'Бесплатный DLM Free Wi-Fi (240 минут по паспорту)',
      en: 'Free DLM Wi-Fi (240 Min via Passport Kiosk)',
      de: 'Gratis-WLAN am DLM (240 Min. per Pass-Kiosk)',
      tr: 'Ücretsiz DLM Wi-Fi (Pasaport Kioskuyla 240 Dk)',
    },
    description: {
      ru: 'В терминалах T2 и T1 стоят белые автоматы. Отсканируйте разворот загранпаспорта — выдаст чек с одноразовым паролем без всякого SMS в роуминге.',
      en: 'White kiosks stand inside both T2 and T1. Swipe your passport photo page to print a 4-hour access voucher without needing roaming SMS.',
      de: 'Weiße Kiosks in T2 und T1 scannen den Reisepass und drucken einen 4-Stunden-Code ganz ohne Roaming-SMS.',
      tr: 'T2 ve T1 içindeki beyaz kiosklardan pasaport taramasıyla SMS beklemeden 4 saatlik ücretsiz şifre alınır.',
    },
  },
  {
    id: 'wifi-bus-cafe',
    badge: { ru: 'ТРАНСПОРТ И КАФЕ', en: 'COACHES & CAFÉS', de: 'BUSSE & CAFÉS', tr: 'MUTTAŞ & KAFELER' },
    title: {
      ru: 'Шаттлы MUTTAŞ, кофейни и отели побережья',
      en: 'MUTTAŞ Airport Shuttles, Cafés & Hotels',
      de: 'MUTTAŞ-Shuttles, Cafés & Unterkünfte',
      tr: 'MUTTAŞ Servisleri, Kafe ve Oteller',
    },
    description: {
      ru: 'Большие автобусы MUTTAŞ и почти все городские кафе раздают Wi-Fi бесплатно (пароль часто написан на чеке или стене).',
      en: 'MUTTAŞ coaches and practically every town café share complimentary Wi-Fi (password often printed at the bottom of your receipt).',
      de: 'MUTTAŞ-Busse und fast alle Cafés bieten Gratis-WLAN (Passwort steht oft direkt auf dem Kassenbon).',
      tr: 'Havalimanı MUTTAŞ araçları ve neredeyse tüm sahil kafelerinde ücretsiz Wi-Fi standarttır.',
    },
  },
  {
    id: 'wifi-remote',
    badge: { ru: 'УДАЛЁННАЯ РАБОТА', en: 'REMOTE WORK', de: 'HOMEOFFICE', tr: 'UZAKTAN ÇALIŞMA' },
    title: {
      ru: 'Видезвонки на виллах в Фаралье и Датче: нужен бэкап Turkcell',
      en: 'Stone Villas in Faralya / Datça: Keep a Turkcell Hotspot',
      de: 'Steinhäuser in Faralya / Datça: Turkcell-Backup einplanen',
      tr: 'Faralya ve Datça Taş Evlerinde Zoom İçin Mobil Yedek Şart',
    },
    description: {
      ru: 'В горных деревнях и отдалённых бухтах домашний ADSL проседает вечерами. Если работаете на Zoom/Meet — обязательно держите пакет 20–50 ГБ от Turkcell для раздачи.',
      en: 'Rural village broadband dips during evening streaming hours. Remote workers relying on Zoom calls should keep a 20–50 GB Turkcell hotspot ready.',
      de: 'Auf dem Land schwankt Festnetz-WLAN abends oft spürbar. Für Video-Calls unbedingt ein 20–50-GB-Paket von Turkcell bereithalten.',
      tr: 'Kırsal bölgelerde akşam saatlerinde ev interneti yavaşlayabileceğinden online toplantılar için mutlaka yedek Turkcell paketi bulundurun.',
    },
  },
  {
    id: 'wifi-28-days',
    badge: { ru: 'СРОК ЖИЗНИ SIM', en: 'SIM EXPIRY', de: '28-TAGE-LIMIT', tr: 'HAT SÜRESİ' },
    title: {
      ru: 'Туристические SIM действуют 28 дней и потом сгорают',
      en: 'Tourist SIM Bundles Last 28 Days & Deactivate After Departure',
      de: 'Touristen-SIMs laufen 28 Tage und verfallen danach',
      tr: 'Turist Hatları 28 Günlük Paketle Sınırlıdır',
    },
    description: {
      ru: 'Без ВНЖ и регулярного пополнения туристический номер автоматически закрывается через несколько месяцев после отъезда — не оставляйте его для привязки важных банковских аккаунтов.',
      en: 'Without a Turkish residence permit and regular top-ups, visitor lines terminate automatically within months. Do not bind critical bank 2FA to a temporary tourist SIM.',
      de: 'Ohne Aufenthaltserlaubnis werden Urlaubs-SIMs wenige Monate nach Abreise abgeschaltet — nie für dauerhafte Online-Banking-TANs verknüpfen.',
      tr: 'Yabancı pasaportlu turist hatları düzenli yükleme yapılmazsa birkaç ay içinde tamamen kapanır; kritik banka doğrulamalarına tanımlanmamalıdır.',
    },
  },
];

export const TELECOM_PHRASES: TelecomPhrase[] = [
  {
    id: 'phr-wifi',
    turkish: 'Wi-Fi şifresi nedir?',
    pronunciation: 'Вай-Фай шифреси́ неди́р?',
    meaning: {
      ru: 'Какой пароль от Wi-Fi?',
      en: 'What is the Wi-Fi password?',
      de: 'Wie lautet das WLAN-Passwort?',
      tr: 'Kafe veya otelde Wi-Fi şifresini sorma',
    },
  },
  {
    id: 'phr-total',
    turkish: 'SIM kart ve aktivasyon dahil toplam fiyat ne kadar?',
    pronunciation: 'Сим карт ве активасьо́н дахи́ль топла́м фия́т не када́р?',
    meaning: {
      ru: 'Какая итоговая цена с самой SIM-картой и активацией?',
      en: 'What is the total price including the SIM card and activation?',
      de: 'Was kostet alles zusammen inklusive SIM-Karte und Freischaltung?',
      tr: 'Bayide sürpriz açılış ücreti çıkmaması için toplam fiyatı teyit etme',
    },
  },
  {
    id: 'phr-pack',
    turkish: 'Turist paketi istiyorum, yirmi gigabayt.',
    pronunciation: 'Тури́ст пакети́ истиё́рум, йирми́ гигаба́йт.',
    meaning: {
      ru: 'Мне нужен туристический пакет, 20 гигабайт.',
      en: 'I would like a tourist package, 20 GB.',
      de: 'Ich hätte gern ein Touristenpaket mit 20 GB.',
      tr: '20 GB’lık standart turist paketi isteme',
    },
  },
  {
    id: 'phr-esim',
    turkish: 'Bu paket için eSIM var mı?',
    pronunciation: 'Бу паке́т ичи́н е-Сим вар мы?',
    meaning: {
      ru: 'Есть ли eSIM-версия для этого тарифа?',
      en: 'Is an eSIM available for this local plan?',
      de: 'Gibt es diesen Tarif auch als eSIM?',
      tr: 'Fiziksel kart yerine yerel operatörden eSIM talep etme',
    },
  },
  {
    id: 'phr-hotspot',
    turkish: 'İnternet paylaşımı (hotspot) açık mı?',
    pronunciation: 'Интерне́т пайлашымы́ ачы́к мы?',
    meaning: {
      ru: 'Работает ли раздача интернета (режим модема)?',
      en: 'Is personal hotspot / tethering enabled on this plan?',
      de: 'Ist Hotspot / Tethering in diesem Tarif freigeschaltet?',
      tr: 'Paketin bilgisayara internet paylaşımına izin verip vermediğini sorma',
    },
  },
];

export const CONNECTIVITY_FAQS: ConnectivityFaq[] = [
  {
    id: 'faq-btk-block',
    question: {
      ru: 'Почему сайт и приложение Airalo / Holafly не открываются, если я уже прилетел в Даламан?',
      en: 'Why won’t my Airalo / Holafly app load once I land in Dalaman?',
      de: 'Warum öffnen sich Airalo / Holafly nach der Landung in Dalaman nicht mehr?',
      tr: 'Yurtdışı travel-eSIM siteleri Türkiye içinde neden açılmıyor?',
    },
    answer: {
      ru: 'Турецкий регулятор BTK ограничил доступ с турецких IP-адресов к доменам и сервисам многих международных провайдеров travel-eSIM. Поэтому покупать и устанавливать профиль eSIM нужно дома до вылета — предварительно загруженный профиль спокойно регистрируется в турецких сотовых сетях после прилёта.',
      en: 'Turkey’s BTK telecom authority blocks local IP access to websites and apps of several foreign travel-eSIM brands. Always buy and install your eSIM profile before boarding—once downloaded onto your phone, it connects smoothly to Turkish towers on arrival.',
      de: 'Die türkische Behörde BTK sperrt den Zugriff auf viele internationale eSIM-Portale aus dem Inland. Kaufen und laden Sie das Profil vor Abflug zu Hause — einmal installiert funktioniert es vor Ort problemlos.',
      tr: 'BTK düzenlemeleri nedeniyle yabancı travel-eSIM platformlarına Türkiye IP adreslerinden erişim engellenmiştir; eSIM profilinin uçuş öncesi yüklenmesi gerekir.',
    },
  },
  {
    id: 'faq-imei-esim',
    question: {
      ru: 'Считается ли зарубежная travel-eSIM (Airalo) в лимит 120 дней IMEI?',
      en: 'Does using a foreign travel eSIM trigger Turkey’s 120-day IMEI countdown?',
      de: 'Zählt eine ausländische Reise-eSIM (z. B. Airalo) in die 120-Tage-IMEI-Frist?',
      tr: 'Yurt dışı kaynaklı travel-eSIM kullanmak 120 günlük IMEI sayacını başlatır mı?',
    },
    answer: {
      ru: 'Обычно 120-дневный счётчик BTK запускается при подключении к сети именно через местную турецкую SIM/eSIM (Turkcell, Vodafone, Türk Telekom). Международные роуминговые eSIM работают как иностранный роуминг и отпускникам на 1–4 недели вообще никак не грозят блокировкой.',
      en: 'Turkey’s local BTK registration clock tracks devices using domestic Turkish carrier SIM/eSIM profiles. Standard international data eSIMs operate via roaming partners and do not lock short-stay travelers’ phones.',
      de: 'Die 120-Tage-Uhr startet regulär bei Nutzung einer türkischen SIM/eSIM. Internationale Roaming-eSIMs belasten Urlaubsreisen bis zu mehreren Wochen nicht.',
      tr: '120 gün sayacı temel olarak yerli Türk operatör SIM/eSIM kartları takıldığında başlar; kısa süreli tatillerde uluslararası dolaşım hatları sorun oluşturmaz.',
    },
  },
  {
    id: 'faq-dual-sim',
    question: {
      ru: 'Как работает хитрость 120 + 120 дней на двухслотовом телефоне без налога 54 258 ₺?',
      en: 'How does the 120 + 120 day Dual-SIM rule work without paying 54,258 ₺?',
      de: 'Wie funktioniert die 120 + 120-Tage-Regel mit Dual-SIM ohne 54.258 ₺ Steuer?',
      tr: 'Çift hatlı telefonda 120 + 120 gün (240 gün) kuralı nasıl işler?',
    },
    answer: {
      ru: 'Счётчик 120 дней привязан не ко всему телефону целиком, а к каждому отдельному 15-значному номеру IMEI. Если в вашем смартфоне есть физический лоток (IMEI 1) и eSIM (IMEI 2), сначала ставьте турецкую SIM в слот 1 на 120 дней, а затем перенесите её на слот eSIM (IMEI 2) ещё на 120 дней — итого 240 дней в году. 1 января лимит сбрасывается.',
      en: 'Turkey tracks each 15-digit IMEI slot separately. Use your physical SIM slot (IMEI 1) for 120 days with a Turkish line, then switch the local line onto your eSIM slot (IMEI 2) for another 120 days—up to 240 days total per calendar year (counters reset January 1).',
      de: 'Jeder IMEI-Slot zählt separat: Erst 120 Tage den physischen SIM-Slot nutzen, danach die türkische Nummer auf die interne eSIM (zweite IMEI) umstellen — macht zusammen bis zu 240 Tage im Jahr.',
      tr: 'BTK her IMEI yuvasını ayrı sayar: 120 gün fiziksel SIM yuvasını, ardından 120 gün eSIM yuvasını kullanarak yılda toplam 240 gün kayıt yaptırmadan kullanılabilir; sayaç her 1 Ocak’ta sıfırlanır.',
    },
  },
  {
    id: 'faq-passport-id',
    question: {
      ru: 'Можно ли оформить турецкую SIM по загранпаспорту в телефоне или по немецкому ID (Personalausweis)?',
      en: 'Can I buy a local Turkish SIM with a passport photo or EU national ID card?',
      de: 'Reicht für eine türkische SIM-Karte der deutsche Personalausweis oder eine Passkopie?',
      tr: 'Yabancı misafirler yerel SIM kart alırken pasaport fotoğrafı veya kimlik kartı geçer mi?',
    },
    answer: {
      ru: 'Нет: дилеры обязаны отсканировать именно физический оригинал загранпаспорта. Фотография на экране телефона и ксерокопия не принимаются, а пластиковые внутренние ID-карты ЕС (Personalausweis) во многих магазинах не проходят в системе регистрации.',
      en: 'No. Carriers must inspect and scan your physical passport booklet—phone photos, paper photocopies, and EU national ID cards frequently fail state activation checks.',
      de: 'Nein. Eine Kopie auf dem Handy wird nicht akzeptiert, und auch beim deutschen Personalausweis verweigert das Kassensystem oft die Eingabe — nehmen Sie unbedingt den Original-Reisepass mit.',
      tr: 'Hayır; yasal kayıt sistemi için mutlaka fiziksel pasaport aslı taranmalıdır, telefon fotoğrafı veya fotokopi kabul edilmez.',
    },
  },
  {
    id: 'faq-total-cost',
    question: {
      ru: 'Почему в аэропорту Даламан просят 50 € за SIM, а в городе та же карта стоит ~30 €?',
      en: 'Why do DLM arrivals desks quote €45–60 while town shops sell tourist packs for ~1,000–1,800 ₺?',
      de: 'Warum verlangen Stände am Flughafen 45–60 €, während Stadtläden nur ~1.000–1.800 ₺ kosten?',
      tr: 'Dalaman Havalimanı ile ilçe merkezindeki turist SIM fiyatları neden bu kadar farklı?',
    },
    answer: {
      ru: 'Стойки внутри терминалов платят высокую арендную плату и ориентируются на уставших туристов сразу с трапа, закладывая дилерскую наценку в 1,5–2 раза. В официальных салонах Даламана, Фетхие или Мармариса базовые пакеты стоят около 1 000–1 800 ₺ (~23–42 € в зависимости от оператора и гигабайтов).',
      en: 'Airport concession counters factor steep terminal rent into tourist convenience bundles (1.5–2× markup). Downtown carrier stores charge ~1,000–1,800 ₺ (~€23–42 depending on carrier and GB allowance).',
      de: 'Terminal-Händler schlagen hohe Flughafenmieten direkt auf den Touristenpreis auf. Offizielle Stadtläden in Dalaman, Fethiye oder Marmaris liegen je nach Anbieter bei rund 1.000–1.800 ₺.',
      tr: 'Havalimanı stantları yüksek kira ve komisyon marjı ekler; ilçe merkezindeki resmi mağazalarda paketler operatöre göre 1.000–1.800 ₺ bandındadır.',
    },
  },
  {
    id: 'faq-russian-cards-esim',
    question: {
      ru: 'Как купить eSIM туристам из России без иностранной карты?',
      en: 'How can travelers without foreign Visa/Mastercard pick an eSIM or SIM?',
      de: 'Welche Alternative gibt es ohne eSIM-fähiges Smartphone oder Auslands-Kreditkarte?',
      tr: 'Yabancı kredi kartı veya eSIM desteği olmayan ziyaretçiler ne yapmalı?',
    },
    answer: {
      ru: 'Некоторые агрегаторы и сервисы принимают оплату картами РФ или СБП (покупать обязательно заранее из дома, пока сайт открывается без турецкой блокировки BTK). Если у вас только наличные евро/доллары или телефон не поддерживает eSIM — смело доезжайте до города на автобусе MUTTAŞ с бесплатным Wi-Fi из терминала и оформляйте Turkcell/Vodafone за наличные лиры по паспорту.',
      en: 'If your phone lacks eSIM support or your card isn’t accepted online, simply take the MUTTAŞ shuttle into town using DLM’s free terminal Wi-Fi, exchange €35–40 at a town Döviz, and pick up a physical SIM with your passport.',
      de: 'Falls Ihr Gerät keine eSIM unterstützt oder Sie bar zahlen möchten: Nutzen Sie am Terminal 240 Min. Gratis-WLAN, fahren mit MUTTAŞ ins Zentrum, tauschen dort Euro in TRY und kaufen die physische SIM im Stadtladen.',
      tr: 'Telefonunuzda eSIM yoksa veya çevrimiçi ödeme yapılamıyorsa DLM ücretsiz Wi-Fi ile merkeze geçip resmi bayiden pasaportla nakit TL karşılığı fiziksel hat alabilirsiniz.',
    },
  },
];

export function resolveConnectivityLocale(raw?: string): LocaleCode {
  return ['ru', 'en', 'de', 'tr'].includes(raw || '') ? (raw as LocaleCode) : 'en';
}
