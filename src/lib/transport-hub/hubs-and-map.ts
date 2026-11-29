import type { TransitMapNode } from './types';

// SOURCE [29.11.2026]: Координаты 10 автовокзалов и автобусных узлов (Otogar), аэропорта DLM и 4 паромных портов синхронизированы с src/lib/transport-data.ts и Nominatim OSM / порталами портов (Marmaris Cruise Port, Fethiye Port, Datça Körmen, Kaş Limanı)
export const TRANSIT_MAP_NODES: TransitMapNode[] = [
  {
    id: 'dlm-airport',
    number: 1,
    category: 'airport',
    zoneSide: 'center',
    coordinates: [28.7905, 36.7195],
    name: {
      ru: 'Аэропорт Даламан (DLM · T1/T2)',
      en: 'Dalaman Airport (DLM · T1/T2)',
      de: 'Flughafen Dalaman (DLM · T1/T2)',
      tr: 'Dalaman Havalimanı (DLM · T1/T2)',
    },
    subtitle: {
      ru: 'Перрон шаттлов MUTTAŞ и HAVAŞ у выхода T1',
      en: 'MUTTAŞ & HAVAŞ Airport Coach Bays Outside T1',
      de: 'MUTTAŞ- & HAVAŞ-Busbahnsteig vor Terminal T1',
      tr: 'T1 Çıkışı Önü MUTTAŞ & HAVAŞ Durakları',
    },
    landmark: {
      ru: '6 км от трассы D400; переход T2 ↔ T1 пешком 3–5 мин направо',
      en: '6 km off D400 highway; 3–5 min walk right from T2 to T1',
      de: '6 km bis D400; 3–5 Min. Fußweg rechts von T2 zu T1',
      tr: 'D400’e 6 km; T2’den sağa yürüyerek 3–5 dk',
    },
    keyLines: {
      ru: 'Прямые шаттлы на Фетхие (360 ₺), Мармарис (500 ₺), Гёджек / Ортаджа (260 ₺)',
      en: 'Direct coaches to Fethiye (360 ₺), Marmaris (500 ₺), Göcek / Ortaca (260 ₺)',
      de: 'Direktbusse nach Fethiye (360 ₺), Marmaris (500 ₺), Göcek / Ortaca (260 ₺)',
      tr: 'Fethiye (360 ₺), Marmaris (500 ₺), Göcek / Ortaca (260 ₺) direkt servisleri',
    },
    paymentNote: {
      ru: 'Наличные ₺ или бесконтактная карта при посадке (без MuğlaKart)',
      en: 'Cash (TRY) or contactless bank card onboard (no MuğlaKart needed)',
      de: 'Bar (TL) oder Kontaktlos-Karte beim Einstieg',
      tr: 'Binişte nakit TL veya temassız banka kartı',
    },
    resortSlug: 'dalaman',
  },
  {
    id: 'otogar-dalaman',
    number: 2,
    category: 'otogar',
    zoneSide: 'center',
    coordinates: [28.8028, 36.7646],
    name: {
      ru: 'Автостанция Даламана (Dalaman Otogarı)',
      en: 'Dalaman Bus Station (Otogar)',
      de: 'Busbahnhof Dalaman (Otogar)',
      tr: 'Dalaman Otogarı',
    },
    subtitle: {
      ru: 'Городской узел у трассы D400',
      en: 'Local town hub near D400 highway',
      de: 'Lokaler Knotenpunkt nahe D400',
      tr: 'D400 yakınında ilçe merkezi terminali',
    },
    landmark: {
      ru: '6 км к северу от аэропорта DLM, центр города Даламан',
      en: '6 km north of DLM airport in Dalaman town center',
      de: '6 km nördlich vom Flughafen DLM im Ortszentrum',
      tr: 'Havalimanının 6 km kuzeyinde ilçe merkezinde',
    },
    keyLines: {
      ru: 'Долмуши на Сарыгерме, Ортаджу, Гёджек и проходящие автобусы по D400',
      en: 'Dolmuş vans to Sarıgerme, Ortaca, Göcek & passing D400 intercity coaches',
      de: 'Dolmuşse nach Sarıgerme, Ortaca, Göcek & D400-Linien',
      tr: 'Sarıgerme, Ortaca, Göcek dolmuşları ve D400 hatları',
    },
    paymentNote: {
      ru: 'MuğlaKart / бесконтактная карта / наличные в долмушах',
      en: 'MuğlaKart / contactless bank card / cash in dolmuş',
      de: 'MuğlaKart / Kontaktlos-Karte / Bar im Dolmuş',
      tr: 'MuğlaKart / temassız kart / dolmuşta nakit',
    },
    resortSlug: 'dalaman',
  },
  {
    id: 'otogar-ortaca',
    number: 3,
    category: 'otogar',
    zoneSide: 'center',
    coordinates: [28.7652, 36.8390],
    name: {
      ru: 'Автовокзал Ортаджи (Ortaca Otogarı)',
      en: 'Ortaca Bus Terminal (Otogar)',
      de: 'Busbahnhof Ortaca (Otogar)',
      tr: 'Ortaca Otogarı',
    },
    subtitle: {
      ru: 'Главный пересадочный хаб в Дальян и Сарыгерме',
      en: 'Main transfer hub for Dalyan & Sarıgerme',
      de: 'Wichtigster Umsteigepunkt für Dalyan & Sarıgerme',
      tr: 'Dalyan ve Sarıgerme aktarma merkezi',
    },
    landmark: {
      ru: 'На трассе D400 в 18 км к северо-западу от DLM',
      en: 'Directly on D400 highway, 18 km northwest of DLM',
      de: 'An der D400, 18 km nordwestlich vom Flughafen DLM',
      tr: 'D400 üzerinde havalimanına 18 km mesafede',
    },
    keyLines: {
      ru: 'Каждые 15–20 мин долмуш в Дальян; стыковка с шаттлами DLM ↔ Мармарис и Фетхие',
      en: 'Every 15–20 min dolmuş to Dalyan; links DLM ↔ Marmaris & Fethiye coaches',
      de: 'Alle 15–20 Min. Dolmuş nach Dalyan; Anschluss an DLM-Busse',
      tr: '15–20 dk’da bir Dalyan dolmuşları; Marmaris ve Fethiye otobüs bağlantısı',
    },
    paymentNote: {
      ru: 'MuğlaKart и наличные лиры на местные долмуши',
      en: 'MuğlaKart & TRY cash for local dolmuş vans',
      de: 'MuğlaKart & TL in bar für lokale Dolmuşse',
      tr: 'MuğlaKart ve ilçe dolmuşlarında nakit TL',
    },
    resortSlug: 'dalyan',
  },
  {
    id: 'otogar-dalyan',
    number: 4,
    category: 'otogar',
    zoneSide: 'center',
    coordinates: [28.6433, 36.8407],
    name: {
      ru: 'Станция долмушей Дальяна (Dalyan Merkez)',
      en: 'Dalyan Dolmuş Terminal',
      de: 'Dalyan Dolmuş-Zentrum',
      tr: 'Dalyan Dolmuş İstasyonu',
    },
    subtitle: {
      ru: 'Конечная в центре рядом с набережной и лодками',
      en: 'Central stop near river promenade & boat pier',
      de: 'Zentrale Haltestelle nahe Flusspromenade & Booten',
      tr: 'Çarşı ve tekne iskelesine yakın durak',
    },
    landmark: {
      ru: 'Центр Дальяна, 10 мин пешком до речного причала на Изтузу',
      en: 'Downtown Dalyan, 10 min walk to İztuzu river boats',
      de: 'Ortsmitte Dalyan, 10 Min. bis zu den Booten nach İztuzu',
      tr: 'Dalyan merkezde İztuzu teknelerine yürüme mesafesinde',
    },
    keyLines: {
      ru: 'Долмуши на Ортаджу, пляж Изтузу (по суше) и Кёйджегиз',
      en: 'Dolmuş to Ortaca, İztuzu Beach (road side) & Köyceğiz',
      de: 'Dolmuş nach Ortaca, İztuzu-Strand (Landweg) & Köyceğiz',
      tr: 'Ortaca, İztuzu Plajı (kara yolu) ve Köyceğiz dolmuşları',
    },
    paymentNote: {
      ru: 'Держите мелкие наличные лиры (50–200 ₺) или MuğlaKart',
      en: 'Keep small TRY notes (50–200 ₺) or MuğlaKart',
      de: 'Kleine TL-Scheine (50–200 ₺) oder MuğlaKart bereithalten',
      tr: 'Küçük TL banknotlar veya MuğlaKart geçerlidir',
    },
    resortSlug: 'dalyan',
  },
  {
    id: 'otogar-sarigerme',
    number: 5,
    category: 'otogar',
    zoneSide: 'center',
    coordinates: [28.7015, 36.7212],
    name: {
      ru: 'Остановка в центре Сарыгерме (Sarıgerme)',
      en: 'Sarıgerme Center Dolmuş Stop',
      de: 'Sarıgerme Zentrum Dolmuş-Halt',
      tr: 'Sarıgerme Merkez Dolmuş Durağı',
    },
    subtitle: {
      ru: 'Улица курорта и подъезд к пляжу и 5★ отелям',
      en: 'Resort main street serving beach & 5★ clubs',
      de: 'Hauptstraße zu Strand & 5★-Resorts',
      tr: 'Plaj ve büyük otellere giden çarşı durağı',
    },
    landmark: {
      ru: '16 км к западу от DLM; до пляжа Сарыгерме ~1,2 км',
      en: '16 km west of DLM; ~1.2 km inland from Sarıgerme sand beach',
      de: '16 km westlich von DLM; ca. 1,2 km vom Strand entfernt',
      tr: 'DLM’nin 16 km batısında, plaja ~1,2 km mesafede',
    },
    keyLines: {
      ru: 'Долмуши Сарыгерме ↔ Ортаджа и Ортаджа ↔ Даламан',
      en: 'Local dolmuş vans linking Sarıgerme ↔ Ortaca & Dalaman',
      de: 'Lokale Dolmuş-Linien nach Ortaca & Dalaman',
      tr: 'Sarıgerme ↔ Ortaca ve Dalaman yerel minibüsleri',
    },
    paymentNote: {
      ru: 'Наличные лиры / MuğlaKart',
      en: 'TRY cash / MuğlaKart',
      de: 'Bar (TL) / MuğlaKart',
      tr: 'Nakit TL / MuğlaKart',
    },
    resortSlug: 'dalaman',
  },
  {
    id: 'otogar-gocek',
    number: 6,
    category: 'otogar',
    zoneSide: 'east',
    coordinates: [28.9405, 36.7538],
    name: {
      ru: 'Остановка Гёджека (трасса D400 и центр)',
      en: 'Göcek D400 & Dolmuş Station',
      de: 'Göcek D400-Halt & Dolmuş',
      tr: 'Göcek D400 ve Dolmuş Durağı',
    },
    subtitle: {
      ru: 'Выход с шаттлов DLM и долмушей Фетхие ↔ Даламан',
      en: 'Stop for DLM airport coaches & Fethiye ↔ Dalaman vans',
      de: 'Halt für Flughafenbusse & Fethiye ↔ Dalaman Linien',
      tr: 'Havalimanı servisi ve Fethiye ↔ Dalaman dolmuş durağı',
    },
    landmark: {
      ru: 'Над посёлком вдоль D400; спуск пешком к маринам ~10–15 мин',
      en: 'Along D400 above town; 10–15 min downhill walk to marinas',
      de: 'Oberhalb des Ortes an der D400; 10–15 Min. bergab zu den Marinas',
      tr: 'D400 üzerinde; marinalara yokuş aşağı 10–15 dk yürüyüş',
    },
    keyLines: {
      ru: 'Частые маршрутки в Фетхие (25 мин) и Даламан / Ортаджу',
      en: 'Frequent dolmuş to Fethiye (25 min) & Dalaman / Ortaca',
      de: 'Häufiger Dolmuş nach Fethiye (25 Min.) & Dalaman',
      tr: 'Fethiye (25 dk) ve Dalaman / Ortaca yönüne sık seferler',
    },
    paymentNote: {
      ru: 'MuğlaKart / бесконтактная карта / наличные ₺',
      en: 'MuğlaKart / contactless bank card / TRY cash',
      de: 'MuğlaKart / Karte / TL bar',
      tr: 'MuğlaKart / temassız kart / nakit TL',
    },
    resortSlug: 'gocek',
  },
  {
    id: 'otogar-koycegiz',
    number: 7,
    category: 'otogar',
    zoneSide: 'west',
    coordinates: [28.6948, 36.9634],
    name: {
      ru: 'Автостанция Кёйджегиза (Köyceğiz Otogarı)',
      en: 'Köyceğiz Bus Terminal (Otogar)',
      de: 'Busbahnhof Köyceğiz (Otogar)',
      tr: 'Köyceğiz Otogarı',
    },
    subtitle: {
      ru: 'Узел на берегу озера и пересадка на Юварлакчай',
      en: 'Lakeside bus hub & Yuvarlakçay / D400 connections',
      de: 'Knotenpunkt am See & Anschluss zur D400',
      tr: 'Göl kıyısı ve D400 aktarma noktası',
    },
    landmark: {
      ru: 'В 1,5 км от развилки на D400 и недалеко от набережной озера',
      en: '1.5 km off the D400 highway near Köyceğiz lakefront',
      de: '1,5 km von der D400 entfernt nahe der Seepromenade',
      tr: 'D400 kavşağına 1,5 km, göl kordonuna yakın',
    },
    keyLines: {
      ru: 'Автобусы в Мармарис, Муглу, Ортаджу и местные маршрутки в Экинджик',
      en: 'Buses to Marmaris, Muğla, Ortaca & local rides to Ekincik',
      de: 'Busse nach Marmaris, Muğla, Ortaca & Ekincik',
      tr: 'Marmaris, Muğla, Ortaca ve Ekincik hatları',
    },
    paymentNote: {
      ru: 'MuğlaKart / банковская карта / наличные',
      en: 'MuğlaKart / contactless card / cash',
      de: 'MuğlaKart / Karte / Bar',
      tr: 'MuğlaKart / kart / nakit',
    },
    resortSlug: 'koycegiz',
  },
  {
    id: 'otogar-fethiye',
    number: 8,
    category: 'otogar',
    zoneSide: 'east',
    coordinates: [29.1413, 36.6276],
    name: {
      ru: 'Автовокзал Фетхие (Fethiye Otogarı)',
      en: 'Fethiye Main Bus Terminal (Otogar)',
      de: 'Hauptbusbahnhof Fethiye (Otogar)',
      tr: 'Fethiye Şehirlerarası Otogarı',
    },
    subtitle: {
      ru: 'Главный транспортный хаб восточной части побережья',
      en: 'Major transit hub for the eastern Turquoise Coast',
      de: 'Hauptknotenpunkt für die Region Fethiye & Kaş',
      tr: 'Bölgenin doğu yakası ana ulaşım merkezi',
    },
    landmark: {
      ru: 'Восточный выезд города (рядом ТЦ Erasta); 2,5 км до центра и Паспатура',
      en: 'East side beside Erasta Mall; 2.5 km from harbor & Paspatur',
      de: 'Im Osten neben dem Erasta-Center; 2,5 km zum Hafen',
      tr: 'Erasta AVM yanında; merkez ve marinaya 2,5 km',
    },
    keyLines: {
      ru: 'Конечная Muttaş/Havaş из DLM; Batı Antalya в Калкан/Каш; рядом (Köyler Garajı) — Олюдениз, Каякёй, Саклыкент',
      en: 'DLM Muttaş/Havaş terminus; Batı Antalya to Kalkan/Kaş; nearby Köyler Garajı for Ölüdeniz, Kayaköy & Saklıkent',
      de: 'Endstation DLM-Bus; Batı Antalya nach Kaş; nebenan (Köyler Garajı) nach Ölüdeniz & Saklıkent',
      tr: 'DLM servis son durağı; Kaş yönüne Batı Antalya; yanındaki Köyler Garajı’ndan Ölüdeniz ve Saklıkent',
    },
    paymentNote: {
      ru: 'Киоски MuğlaKart (Dolummatik), NFC и кассы Obilet/лайнеров',
      en: 'MuğlaKart kiosks (Dolummatik), NFC & intercity ticket offices',
      de: 'MuğlaKart-Automaten, NFC & Fernbus-Schalter',
      tr: 'MuğlaKart dolum noktaları, temassız kart ve şehirlerarası gişeler',
    },
    resortSlug: 'fethiye',
  },
  {
    id: 'otogar-marmaris',
    number: 9,
    category: 'otogar',
    zoneSide: 'west',
    coordinates: [28.2573, 36.8624],
    name: {
      ru: 'Автовокзал Мармариса (Marmaris Otogarı)',
      en: 'Marmaris Main Bus Terminal (Otogar)',
      de: 'Hauptbusbahnhof Marmaris (Otogar)',
      tr: 'Marmaris Otogarı',
    },
    subtitle: {
      ru: 'Конечная шаттлов DLM и узел на Датчу и Бозбурун',
      en: 'DLM coach terminus & hub for Datça, İçmeler & Bozburun',
      de: 'Endstation DLM-Shuttle & Drehkreuz für Datça und İçmeler',
      tr: 'DLM servis son durağı; Datça, İçmeler ve Bozburun aktarma noktası',
    },
    landmark: {
      ru: 'На въезде в Мармарис со стороны перевала Сакар; у выхода стоят городские долмуши',
      en: 'At the northern town entrance; city dolmuş ranks wait directly outside',
      de: 'Am nördlichen Stadteingang; Stadt-Dolmuşse direkt vor dem Ausgang',
      tr: 'Şehir girişinde; çıkış kapısında şehir içi dolmuş durakları bulunur',
    },
    keyLines: {
      ru: 'Прямой MUTTAŞ в Датчу (275 ₺), Ичмелер (50 ₺), Турунч, Акьяку и междугородние рейсы',
      en: 'Direct MUTTAŞ to Datça (275 ₺), İçmeler (50 ₺), Turunç, Akyaka & intercity lines',
      de: 'Direktbus MUTTAŞ nach Datça (275 ₺), İçmeler (50 ₺), Turunç & Akyaka',
      tr: 'Datça (275 ₺), İçmeler (50 ₺), Turunç, Akyaka ve şehirlerarası hatlar',
    },
    paymentNote: {
      ru: 'MuğlaKart / бесконтактные карты / кассы междугородних автобусов',
      en: 'MuğlaKart / contactless cards / intercity ticket desks',
      de: 'MuğlaKart / Kontaktlos-Karten / Fernbus-Kassen',
      tr: 'MuğlaKart / temassız kart / şehirlerarası gişeler',
    },
    resortSlug: 'marmaris',
  },
  {
    id: 'otogar-kas',
    number: 10,
    category: 'otogar',
    zoneSide: 'east',
    coordinates: [29.6389, 36.2025],
    name: {
      ru: 'Автовокзал Каша (Kaş Otogarı · провинция Анталья)',
      en: 'Kaş Bus Terminal (Otogar · Antalya Province)',
      de: 'Busbahnhof Kaş (Otogar · Provinz Antalya)',
      tr: 'Kaş Otogarı (Antalya İli)',
    },
    subtitle: {
      ru: 'Граница тарифных зон: MuğlaKart здесь НЕ работает',
      en: 'Province border: MuğlaKart is NOT valid in Kaş',
      de: 'Provinzgrenze: MuğlaKart gilt hier NICHT',
      tr: 'İl sınırı: MuğlaKart burada GEÇERLİ DEĞİLDİR',
    },
    landmark: {
      ru: 'Центр Каша, в 5 минутах ходьбы вверх от гавани и порта на Мейс',
      en: 'Central Kaş, 5 min uphill walk from harbor and Meis ferry pier',
      de: 'Zentrum Kaş, 5 Min. oberhalb vom Hafen & Meis-Anleger',
      tr: 'Kaş merkezde, liman ve Meis iskelesine 5 dk yürüme mesafesinde',
    },
    keyLines: {
      ru: 'Рейсы в Калкан, Патару (Гелемиш), Фетхие, Демре и Анталью (Batı Antalya)',
      en: 'Coaches to Kalkan, Patara (Gelemiş), Fethiye, Demre & Antalya',
      de: 'Verbindungen nach Kalkan, Patara, Fethiye, Demre & Antalya',
      tr: 'Kalkan, Patara, Fethiye, Demre ve Antalya seferleri',
    },
    paymentNote: {
      ru: 'Наличные лиры / карты на стойках; здесь начинается сеть Antalya',
      en: 'TRY cash / card at counter; Antalya province transit rules apply',
      de: 'Bar (TL) / Karte am Schalter (Provinz Antalya)',
      tr: 'Nakit TL / gişede kart (Antalya ili tarifesi)',
    },
    resortSlug: 'kas',
  },
  {
    id: 'otogar-datca',
    number: 11,
    category: 'otogar',
    zoneSide: 'west',
    coordinates: [27.6896, 36.7262],
    name: {
      ru: 'Автовокзал Датчи (Datça Otogarı)',
      en: 'Datça Bus Terminal (Otogar)',
      de: 'Busbahnhof Datça (Otogar)',
      tr: 'Datça Otogarı',
    },
    subtitle: {
      ru: 'Западный край региона: рейсы в Мармарис, Книдос и Паламутбюкю',
      en: 'Westernmost hub: links to Marmaris, Knidos & Palamutbükü',
      de: 'Westlichster Knoten: nach Marmaris, Knidos & Palamutbükü',
      tr: 'En batı nokta: Marmaris, Knidos ve Palamutbükü hatları',
    },
    landmark: {
      ru: 'Центр новой Датчи; 10 мин до городской набережной',
      en: 'Central New Datça, 10 min walk to the seafront',
      de: 'Zentrum Neu-Datça, 10 Min. bis zur Promenade',
      tr: 'Datça ilçe merkezinde, sahile 10 dk yürüme mesafesinde',
    },
    keyLines: {
      ru: 'MUTTAŞ в Мармарис (275 ₺, ~75 мин), долмуши в Старую Датчу, Паламутбюкю, Книдос и на причал Кёрмен',
      en: 'MUTTAŞ to Marmaris (275 ₺, ~75 min), local vans to Eski Datça, Palamutbükü, Knidos & Körmen ferry pier',
      de: 'MUTTAŞ nach Marmaris (275 ₺), Dolmuşse nach Eski Datça, Palamutbükü, Knidos & Hafen Körmen',
      tr: 'Marmaris otobüsleri (275 ₺), Eski Datça, Palamutbükü, Knidos ve Körmen iskelesi dolmuşları',
    },
    paymentNote: {
      ru: 'MuğlaKart / бесконтактная карта / наличные в сельских долмушах',
      en: 'MuğlaKart / contactless card / cash on peninsula dolmuş',
      de: 'MuğlaKart / Karte / Bar auf der Halbinsel',
      tr: 'MuğlaKart / kart / yarımada dolmuşlarında nakit',
    },
    resortSlug: 'dacha',
  },
  {
    id: 'port-marmaris',
    number: 12,
    category: 'ferry',
    zoneSide: 'west',
    coordinates: [28.2792, 36.8491],
    name: {
      ru: 'Порт Мармариса (Marmaris Cruise Port → о. Родос)',
      en: 'Marmaris Cruise Port (→ Rhodes, Greece)',
      de: 'Marmaris Cruise Port (→ Rhodos, Griechenland)',
      tr: 'Marmaris Kruvaziyer Limanı (→ Rodos)',
    },
    subtitle: {
      ru: 'Международный паромный терминал в Грецию',
      en: 'International passenger & car ferry terminal to Rhodes',
      de: 'Internationaler Fährhafen nach Rhodos',
      tr: 'Yunanistan Rodos Adası feribot terminali',
    },
    landmark: {
      ru: 'Бухта Мармариса (восточная часть набережной, мимо марины Netsel)',
      en: 'Eastern side of Marmaris bay past Netsel Marina',
      de: 'Östlich der Netsel Marina in der Bucht von Marmaris',
      tr: 'Netsel Marina devamında doğu rıhtımı',
    },
    keyLines: {
      ru: 'Скоростной катамаран на о. Родос (~45–60 мин, ~55–63 € в 1 сторону)',
      en: 'High-speed catamaran to Rhodes (~45–60 min, ~€55–63 one way)',
      de: 'Katamaran nach Rhodos (~45–60 Min., ca. 55–63 € einfach)',
      tr: 'Rodos hızlı katamaranı (~45–60 dk, tek yön ~55–63 €)',
    },
    paymentNote: {
      ru: 'Прибыть за 60–90 мин до отплытия для паспортного контроля',
      en: 'Arrive 60–90 min before sailing for passport & customs control',
      de: '60–90 Min. vor Abfahrt für Passkontrolle eintreffen',
      tr: 'Pasaport ve gümrük işlemleri için 60–90 dk önce limanda olun',
    },
    resortSlug: 'marmaris',
  },
  {
    id: 'port-fethiye',
    number: 13,
    category: 'ferry',
    zoneSide: 'east',
    coordinates: [29.1096, 36.6228],
    name: {
      ru: 'Порт Фетхие (Fethiye Port → о. Родос)',
      en: 'Fethiye Passenger Port (→ Rhodes, Greece)',
      de: 'Fährhafen Fethiye (→ Rhodos, Griechenland)',
      tr: 'Fethiye Limanı (→ Rodos)',
    },
    subtitle: {
      ru: 'Паромный причал на набережной Фетхие',
      en: 'Seafront ferry terminal in central Fethiye',
      de: 'Fährterminal an der Uferpromenade Fethiye',
      tr: 'Fethiye sahilindeki uluslararası yolcu iskelesi',
    },
    landmark: {
      ru: 'Западный край набережной Кордон, рядом с яхтенной мариной Ece Saray',
      en: 'West end of Kordon promenade near Ece Saray Marina',
      de: 'Westliches Ende der Kordon-Promenade nahe Ece Saray Marina',
      tr: 'Kordon boyu batı ucu, Ece Saray Marina yanı',
    },
    keyLines: {
      ru: 'Катамаран на о. Родос (~1 ч 30 мин, ~45–55 € в 1 сторону)',
      en: 'Catamaran to Rhodes (~1h 30m, ~€45–55 one way)',
      de: 'Katamaran nach Rhodos (~1 Std. 30 Min., ca. 45–55 €)',
      tr: 'Rodos katamaranı (~1 saat 30 dk, tek yön ~45–55 €)',
    },
    paymentNote: {
      ru: 'Прибыть за 60–90 мин (таможня, проверка шенгенской визы / Gate Visa)',
      en: 'Arrive 60–90 min early (customs & Schengen / Greek Gate Visa check)',
      de: '60–90 Min. vorher (Zoll & Visumkontrolle)',
      tr: 'Gümrük ve vize/kapıda vize kontrolü için 60–90 dk önce gelin',
    },
    resortSlug: 'fethiye',
  },
  {
    id: 'port-datca-kormen',
    number: 14,
    category: 'ferry',
    zoneSide: 'west',
    coordinates: [27.6178, 36.7709],
    name: {
      ru: 'Причал Кёрмен, Датча (Körmen → Бодрум)',
      en: 'Körmen Ferry Pier, Datça (→ Bodrum)',
      de: 'Fähranleger Körmen, Datça (→ Bodrum)',
      tr: 'Datça Körmen Feribot İskelesi (→ Bodrum)',
    },
    subtitle: {
      ru: 'Автомобильно-пассажирский паром через залив Гёкова',
      en: 'Domestic car & passenger ferry across Gökova Gulf',
      de: 'Autofähre über den Golf von Gökova nach Bodrum',
      tr: 'Gökova Körfezi arabalı ve yolcu feribotu',
    },
    landmark: {
      ru: 'Северное побережье полуострова Датча (~9 км от города Датча)',
      en: 'North shore of Datça Peninsula (~9 km from Datça town)',
      de: 'Nordküste der Halbinsel Datça (~9 km vom Zentrum)',
      tr: 'Datça yarımadasının kuzey kıyısı (ilçe merkezine ~9 km)',
    },
    keyLines: {
      ru: 'Паром в Бодрум (~1 ч 45 мин) — срезает более 200 км горного объезда!',
      en: 'Ferry to Bodrum (~1h 45m) — saves 200+ km of mountain driving!',
      de: 'Fähre nach Bodrum (~1 Std. 45 Min.) — spart über 200 km Umweg!',
      tr: 'Bodrum feribotu (~1 saat 45 dk) — karayoluna göre 200+ km tasarruf!',
    },
    paymentNote: {
      ru: 'Внутренний рейс без паспорта (пешие пассажиры и автомобили)',
      en: 'Domestic Turkish crossing — no passport control (foot & cars)',
      de: 'Inlandsfähre ohne Passkontrolle (Fußgänger & Pkw)',
      tr: 'Yurt içi sefer (pasaportsuz, yaya ve araçlı geçiş)',
    },
    resortSlug: 'dacha',
  },
  {
    id: 'port-kas',
    number: 15,
    category: 'ferry',
    zoneSide: 'east',
    coordinates: [29.6396, 36.1991],
    name: {
      ru: 'Порт Каша (Kaş Limanı → о. Мейс)',
      en: 'Kaş Harbour Ferry Pier (→ Meis, Greece)',
      de: 'Hafen Kaş (→ Insel Meis, Griechenland)',
      tr: 'Kaş Limanı (→ Meis Adası)',
    },
    subtitle: {
      ru: 'Самая короткая морская переправа из Турции в Грецию',
      en: 'Shortest sea crossing from Turkey to Greece (20–30 min)',
      de: 'Kürzeste Fährüberfahrt in die EU (20–30 Min.)',
      tr: 'Yunanistan’a en kısa deniz geçişi (20–30 dk)',
    },
    landmark: {
      ru: 'Центральная бухта Каша прямо у главной площади и променада',
      en: 'Central Kaş bay right beside the main square & promenade',
      de: 'Direkt im Hafen von Kaş am Hauptplatz',
      tr: 'Kaş merkez meydanı ve kordon boyu rıhtımı',
    },
    keyLines: {
      ru: 'Катера на остров Мейс / Кастелоризо (~20–30 мин, ~25–30 € в 1 сторону)',
      en: 'Daily boats to Meis / Kastellorizo (~20–30 min, ~€25–30 one way)',
      de: 'Boote nach Meis / Kastellorizo (~20–30 Min., ca. 25–30 €)',
      tr: 'Meis Adası tekneleri (~20–30 dk, tek yön ~25–30 €)',
    },
    paymentNote: {
      ru: 'Паспортный контроль в порту за 60 мин (Шенген или Gate Visa)',
      en: 'Port passport control 60 min prior (Schengen or Gate Visa)',
      de: 'Passkontrolle im Hafen 60 Min. vor Abfahrt',
      tr: '60 dk önce limanda pasaport kontrolü (Schengen veya Kapıda Vize)',
    },
    resortSlug: 'kas',
  },
];

export const TRANSIT_POLYLINES: Array<{
  id: string;
  color: string;
  dashed?: boolean;
  coordinates: [number, number][];
}> = [
  {
    id: 'd400-backbone',
    color: '#0284c7',
    coordinates: [
      [27.6896, 36.7262], // Datça
      [28.2573, 36.8624], // Marmaris
      [28.6948, 36.9634], // Köyceğiz
      [28.7652, 36.8390], // Ortaca
      [28.8028, 36.7646], // Dalaman
      [28.9405, 36.7538], // Göcek
      [29.1413, 36.6276], // Fethiye
      [29.6389, 36.2025], // Kaş
    ],
  },
  {
    id: 'ferry-datca-bodrum',
    color: '#0d9488',
    dashed: true,
    coordinates: [
      [27.6178, 36.7709], // Körmen
      [27.4305, 37.0320], // Bodrum direction
    ],
  },
  {
    id: 'ferry-marmaris-rhodes',
    color: '#0d9488',
    dashed: true,
    coordinates: [
      [28.2792, 36.8491], // Marmaris Cruise Port
      [28.2278, 36.4412], // Rhodes port
    ],
  },
  {
    id: 'ferry-fethiye-rhodes',
    color: '#0d9488',
    dashed: true,
    coordinates: [
      [29.1096, 36.6228], // Fethiye Port
      [28.2278, 36.4412], // Rhodes port
    ],
  },
  {
    id: 'ferry-kas-meis',
    color: '#0d9488',
    dashed: true,
    coordinates: [
      [29.6396, 36.1991], // Kaş Limanı
      [29.5916, 36.1502], // Meis harbor
    ],
  },
];
