// SOURCE [01.12.2026]: Кадастровая и рыночная справка по недвижимости провинции Мугла: официальный портал Земельного кадастра Турции TKGM Parsel Sorgu (URL: https://parselsorgu.tkgm.gov.tr/), площадки Hepsiemlak (URL: https://www.hepsiemlak.com/) и Sahibinden (URL: https://www.sahibinden.com/).

import {
  DueDiligenceCheckItem,
  LocaleCode,
  PropertyLaw2026Item,
  RealEstateDistrictItem,
  RealEstateFaq,
  SearchChannelItem,
} from './types';

export function resolveRealEstateLocale(raw?: string): LocaleCode {
  if (raw === 'ru' || raw === 'en' || raw === 'de' || raw === 'tr') {
    return raw;
  }
  return 'en';
}

export const REAL_ESTATE_DISTRICTS: RealEstateDistrictItem[] = [
  {
    id: 'dalaman-ortaca',
    name: {
      ru: 'Даламан и Ортаджа',
      en: 'Dalaman & Ortaca',
      de: 'Dalaman & Ortaca',
      tr: 'Dalaman ve Ortaca',
    },
    subAreas: {
      ru: 'Центр Даламана, Ататюρκ, Акдениз, Ортаджа',
      en: 'Dalaman Center, Atatürk, Ortaca, Sarıgerme road',
      de: 'Dalaman Zentrum, Ortaca, Straße nach Sarıgerme',
      tr: 'Dalaman Merkez, Atatürk, Ortaca, Sarıgerme hattı',
    },
    goals: ['year_round', 'investment', 'wintering'],
    buyPriceRangeEur: {
      ru: '1+1 от €95k–€135k · виллы от €240k',
      en: '1+1 apts €95k–€135k · villas from €240k',
      de: '1+1 Apt. 95.000–135.000 € · Villen ab 240.000 €',
      tr: '1+1 daire €95k–€135k · villalar €240k+',
    },
    rentMonthlyEur: {
      ru: '€450–€750 / мес. (долгий срок)',
      en: '€450–€750 / mo (annual lease)',
      de: '450–750 € / Monat (Langzeitmiete)',
      tr: '€450–€750 / ay (uzun dönem)',
    },
    aidatRangeEur: {
      ru: '€15–€50 / мес.',
      en: '€15–€50 / mo',
      de: '15–50 € / Mon.',
      tr: '€15–€50 / ay',
    },
    winterCharacter: {
      ru: 'Живой турецкий город: школы, больницы, рынок и 10 мин до аэропорта DLM работают все 12 месяцев.',
      en: 'Active year-round Turkish town: schools, hospitals, weekly markets & 10-min airport access never shut down.',
      de: 'Lebendige Ganzjahresstadt: Schulen, Klinik, Märkte & 10 Min. zum Flughafen DLM ganzjährig offen.',
      tr: '12 ay canlı yerel yaşam: hastaneler, okullar, pazarlar ve DLM havalimanına 10 dakika mesafe.',
    },
    mahalleNote: {
      ru: 'Большинство кварталов открыты для прописки ВНЖ (при стоимости по ТАПУ от $200k).',
      en: 'Most neighborhoods remain open below the 20% foreign quota (still needs $200k+ TAPU).',
      de: 'Überwiegend offene Mahalles unter der 20-%-Quote (TAPU ab 200.000 USD nötig).',
      tr: 'Mahallelerin büyük bölümü %20 kotası altındadır (yabancı ikameti için $200k TAPU gerekir).',
    },
    pros: {
      ru: 'Ровный рельеф (удобно без машины/на велосипеде), самый низкий вход и запас роста цены.',
      en: 'Flat terrain, best value per m², fast airport access & steady capital appreciation.',
      de: 'Flaches Gelände, niedrigster Einstiegspreis & gute langfristige Wertsteigerung.',
      tr: 'Düz arazi, bölgeye kıyasla uygun metrekare fiyatı ve havalimanına yakınlık.',
    },
    cons: {
      ru: 'До пляжей Сарыгерме и Сарсала нужно ехать 15–20 минут — море не в пешей доступности.',
      en: '15–20 min drive to Sarıgerme or Sarsala beaches — not a walkable seafront lifestyle.',
      de: '15–20 Min. Fahrt bis zu den Stränden Sarıgerme/Sarsala, kein direktes Meer vor der Tür.',
      tr: 'Sarıgerme veya Sarsala plajlarına araçla 15–20 dk sürüş gerektirir.',
    },
  },
  {
    id: 'fethiye-calis',
    name: {
      ru: 'Фетхие (Центр и Чалыш)',
      en: 'Fethiye (Town & Çalış)',
      de: 'Fethiye (Zentrum & Çalış)',
      tr: 'Fethiye (Merkez ve Çalış)',
    },
    subAreas: {
      ru: 'Ташъяка, Фотча, Чалыш, Тузла, Карагёзлер',
      en: 'Taşyaka, Foça/Çalış, Tuzla, Karagözler',
      de: 'Taşyaka, Foça/Çalış, Tuzla, Karagözler',
      tr: 'Taşyaka, Foça/Çalış, Tuzla, Karagözler',
    },
    goals: ['year_round', 'wintering', 'investment'],
    buyPriceRangeEur: {
      ru: '1+1 / 2+1 от €120k–€210k',
      en: '1+1 / 2+1 apts €120k–€210k',
      de: '1+1 / 2+1 Apt. 120.000–210.000 €',
      tr: '1+1 / 2+1 daire €120k–€210k',
    },
    rentMonthlyEur: {
      ru: '€600–€1 100 / мес.',
      en: '€600–€1,100 / mo',
      de: '600–1.100 € / Monat',
      tr: '€600–€1.100 / ay',
    },
    aidatRangeEur: {
      ru: '€25–€80 / мес.',
      en: '€25–€80 / mo',
      de: '25–80 € / Mon.',
      tr: '€25–€80 / ay',
    },
    winterCharacter: {
      ru: 'Лучшая круглогодичная инфраструктура на всём побережье: набережная, марина, частные клиники и школы.',
      en: 'Strongest year-round city hub on the coast: seafront promenade, private hospitals, schools & large expat base.',
      de: 'Beste Ganzjahres-Infrastruktur: Promenade, Privatkliniken, Schulen & große internationale Community.',
      tr: 'Bölgenin en güçlü 12 aylık şehir merkezi: kordon, özel hastaneler, okullar ve marinalar.',
    },
    mahalleNote: {
      ru: 'Внимание: часть популярных прибрежных кварталов Фетхие (особенно у Чалыша) закрыта по 20% квоте — проверяйте код на goc.gov.tr.',
      en: 'Watch closely: several waterfront mahalles near Çalış sit on the 20% closed list — verify on goc.gov.tr before paying.',
      de: 'Achtung: Mehrere Küstenviertel (v. a. rund um Çalış) sind wegen der 20-%-Quote gesperrt.',
      tr: 'Dikkat: Çalış ve merkez sahil mahallelerinin bazıları %20 kotası nedeniyle yabancı ikametine kapalıdır.',
    },
    pros: {
      ru: 'Ликвидность при перепродаже, всё в пешей доступности, активное сообщество зимовщиков.',
      en: 'High resale liquidity, walkable seafront & vibrant winter social life.',
      de: 'Hohe Wiederverkaufsliquidität, kurze Wege & aktives Winterleben.',
      tr: 'Yüksek ikinci el likiditesi, yürüyüş mesafesinde sosyal hayat ve güçlü kira talebi.',
    },
    cons: {
      ru: 'Летом плотный трафик и парковка; многие дома 1990–2000-х без лифта и центрального отопления.',
      en: 'Heavy summer traffic & older 1990s apartments frequently lack elevators or proper winter insulation.',
      de: 'Sommerstaus & ältere Bauten oft ohne Aufzug oder zentrale Heizung.',
      tr: 'Yazın trafik ve park yoğunluğu; eski binalarda ısı yalıtımı/doğalgaz olmayabilir.',
    },
  },
  {
    id: 'ovacik-uzumlu',
    name: {
      ru: 'Оваджик, Хисароню и Узюмлю',
      en: 'Ovacık, Hisarönü & Üzümlü',
      de: 'Ovacık, Hisarönü & Üzümlü',
      tr: 'Ovacık, Hisarönü ve Üzümlü',
    },
    subAreas: {
      ru: 'Предгорья Бабадага и сосновая долина Узюмлю',
      en: 'Babadağ foothills & pine-shaded Üzümlü valley',
      de: 'Ausläufer des Babadağ & Bergdorf Üzümlü',
      tr: 'Babadağ etekleri ve çam ormanlı Üzümlü vadisi',
    },
    goals: ['villa_premium', 'investment'],
    buyPriceRangeEur: {
      ru: 'Виллы с бассейном от €280k–€480k',
      en: 'Pool villas €280k–€480k',
      de: 'Poolvillen 280.000–480.000 €',
      tr: 'Havuzlu villalar €280k–€480k',
    },
    rentMonthlyEur: {
      ru: '€1 100–€1 900 / мес.',
      en: '€1,100–€1,900 / mo',
      de: '1.100–1.900 € / Monat',
      tr: '€1.100–€1.900 / ay',
    },
    aidatRangeEur: {
      ru: '€60–€180 / мес. (уход за бассейном)',
      en: '€60–€180 / mo (pool/garden)',
      de: '60–180 € / Mon. (Pool/Garten)',
      tr: '€60–€180 / ay (havuz/bahçe)',
    },
    winterCharacter: {
      ru: 'Хисароню зимой почти пустеет, в Узюмлю на высоте 500 м прохладнее на 4–5 °C и нужны печь/камин или тёплый пол.',
      en: 'Hisarönü goes quiet Nov–Mar; Üzümlü sits at ~500m elevation, 4–5 °C cooler in winter requiring wood stoves or heat pumps.',
      de: 'Hisarönü schläft im Winter ein; im Bergdorf Üzümlü ist es 4–5 °C kühler (Kamin oder Wärmepumpe nötig).',
      tr: 'Hisarönü kışın sakinleşir; 500 m rakımlı Üzümlü’de kışın şömine veya ısı pompası gerekir.',
    },
    mahalleNote: {
      ru: 'Статус Олюдениз/Оваджик зависит от конкретного микрорайона; отдельные виллы в Узюмлю часто проходят порог $200k.',
      en: 'Ölüdeniz/Ovacık eligibility varies by sub-zone; detached Üzümlü villas typically exceed the $200k threshold.',
      de: 'Quotenstatus je nach Teilgebiet unterschiedlich; freistehende Villen in Üzümlü liegen meist über 200.000 USD.',
      tr: 'Ölüdeniz/Ovacık bölgesi kotaya göre kontrol edilmelidir; Üzümlü villaları genelde $200k eşiğinin üzerindedir.',
    },
    pros: {
      ru: 'Тишина, сосновый воздух, прохладнее летом на 3–5 °C и просторные участки.',
      en: 'Cooler summer nights, pine forest backdrop & spacious detached plots.',
      de: 'Angenehmere Sommernächte, Pinienwald & große Privatgrundstücke.',
      tr: 'Yaz akşamları şehir merkezinden 3–5 °C daha serin, doğa içinde müstakil yaşam.',
    },
    cons: {
      ru: 'Без собственного авто жить невозможно; для легальной посуточной сдачи нужна лицензия №7464.',
      en: 'Car essential year-round; short-term summer Airbnb lets require full Law 7464 tourism licensing.',
      de: 'Eigenes Auto zwingend nötig; Ferienvermietung braucht Lizenz nach Gesetz Nr. 7464.',
      tr: 'Araçsız yaşam zordur; 100 gün altı kiralama için 7464 sayılı kanun izin belgesi şarttır.',
    },
  },
  {
    id: 'gocek',
    name: {
      ru: 'Гёджек',
      en: 'Göcek',
      de: 'Göcek',
      tr: 'Göcek',
    },
    subAreas: {
      ru: 'Закрытые комплексы у 6 марин и предгорные виллы',
      en: 'Gated marina residences & hillside villas',
      de: 'Gated-Residenzen nahe der 6 Marinas & Hangvillen',
      tr: 'Marinalar çevresi site daireleri ve yamaç villaları',
    },
    goals: ['villa_premium', 'investment'],
    buyPriceRangeEur: {
      ru: 'Апартаменты €280k+ · виллы €600k–€1.5M+',
      en: 'Apartments €280k+ · villas €600k–€1.5M+',
      de: 'Apartments ab 280.000 € · Villen 600.000–1,5 Mio.+ €',
      tr: 'Daireler €280k+ · villalar €600k–€1.5M+',
    },
    rentMonthlyEur: {
      ru: '€1 200–€2 800 / мес.',
      en: '€1,200–€2,800 / mo',
      de: '1.200–2.800 € / Monat',
      tr: '€1.200–€2.800 / ay',
    },
    aidatRangeEur: {
      ru: '€120–€350 / мес.',
      en: '€120–€350 / mo',
      de: '120–350 € / Mon.',
      tr: '€120–€350 / ay',
    },
    winterCharacter: {
      ru: 'Камерная жизнь яхтсменов: тихо, безопасно, но большая часть ресторанов и бутиков работает с апреля по ноябрь.',
      en: 'Quiet yachting enclave off-season: immaculate & secure, though many marina cafés close Nov–Mar.',
      de: 'Exklusive Yacht-Enklave: im Winter sehr ruhig und gepflegt, viele Lokale nur Apr–Nov offen.',
      tr: 'Kışın tekne sahipleriyle sakin, düzenli ve güvenli bir marina kasabası atmosferi.',
    },
    mahalleNote: {
      ru: 'В Гёджеке жёсткие экологические ограничения на высоту застройки (макс. 2 этажа); статус квартала уточняется перед задатком.',
      en: 'Strict environmental two-story building caps preserve exclusivity; verify mahalle quota on goc.gov.tr.',
      de: 'Strenge Bauhöhenlimits (max. 2 Stockwerke) sichern Werterhalt; Mahalle-Status vorab prüfen.',
      tr: 'İki kat sınırı ve özel çevre koruma statüsü arzı kısıtlar; yabancı alıcıda mahalle kotası kontrol edilmelidir.',
    },
    pros: {
      ru: 'Статусный сегмент, защита от массовой застройки, 20 мин до аэропорта Даламан.',
      en: 'Blue-chip capital preservation, zero high-rises & 20 min to DLM Airport.',
      de: 'Höchste Wertstabilität, keine Hochhäuser & 20 Min. zum Flughafen DLM.',
      tr: 'Yüksek prestij ve değer koruma, çarpık kentleşme yok, DLM havalimanına 20 dk.',
    },
    cons: {
      ru: 'Самая высокая цена метра в Мугле и ощутимые ежемесячные расходы на айдат.',
      en: 'Highest entry cost per m² in Muğla plus substantial gated-complex maintenance fees.',
      de: 'Höchste Quadratmeterpreise in Muğla sowie spürbare monatliche Aidat-Nebenkosten.',
      tr: 'Muğla’nın en yüksek m² maliyetleri ve yüksek site aidat giderleri.',
    },
  },
  {
    id: 'dalyan',
    name: {
      ru: 'Дальян',
      en: 'Dalyan',
      de: 'Dalyan',
      tr: 'Dalyan',
    },
    subAreas: {
      ru: 'Мараш, Гюльпынар, виллы вдоль канала и садов',
      en: 'Maraş, Gülpınar, riverside & citrus-grove villas',
      de: 'Maraş, Gülpınar, Flusslage & Zitrushain-Villen',
      tr: 'Maraş, Gülpınar, kanal boyu ve bahçeli müstakil villalar',
    },
    goals: ['wintering', 'year_round', 'villa_premium'],
    buyPriceRangeEur: {
      ru: 'Отдельные виллы €250k–€480k',
      en: 'Detached villas €250k–€480k',
      de: 'Freistehende Villen 250.000–480.000 €',
      tr: 'Müstakil villalar €250k–€480k',
    },
    rentMonthlyEur: {
      ru: '€800–€1 500 / мес.',
      en: '€800–€1,500 / mo',
      de: '800–1.500 € / Monat',
      tr: '€800–€1.500 / ay',
    },
    aidatRangeEur: {
      ru: '€0–€90 / мес. (часто без УК)',
      en: '€0–€90 / mo (often private plot)',
      de: '0–90 € / Mon. (meist Einzelgrundstück)',
      tr: '€0–€90 / ay (çoğu müstakil parsel)',
    },
    winterCharacter: {
      ru: 'Умиротворённая деревня, любимая британскими и немецкими экспатами; из-за реки зимой высокая влажность, важно проветривание.',
      en: 'Peaceful village beloved by British & German retirees; riverside proximity makes damp protection important Nov–Feb.',
      de: 'Entspanntes Dorf bei DACH/UK-Residenten; Flussnähe erfordert im Winter gute Entfeuchtung.',
      tr: 'Yıl boyu yabancı sakinlerin sevdiği huzurlu yaşam; kışın nehir nemine karşı ısıtma önemlidir.',
    },
    mahalleNote: {
      ru: 'Особо охраняемая природная зона (запрет многоэтажек). Подходит под бюджет $200k+ для ВНЖ в открытых границах.',
      en: 'Protected eco-zone keeping heights low; detached villas generally meet the $200k residency valuation.',
      de: 'Naturschutzgebiet ohne Großbauten; Villen erfüllen preislich meist die 200.000-USD-Grenze.',
      tr: 'Özel Çevre Koruma Bölgesi sayesinde alçak katlı doku korunmuştur.',
    },
    pros: {
      ru: 'Свои сады с гранатами и цитрусовыми, равнина для велосипедов, отсутствие суеты.',
      en: 'Private citrus gardens, flat bike-friendly streets & authentic community vibe.',
      de: 'Eigene Obstgärten, flache Fahrradwege & entspannte Dorfgemeinschaft.',
      tr: 'Narenciye bahçeli geniş arsalar, bisiklet dostu düz yollar ve sakin atmosfer.',
    },
    cons: {
      ru: 'До пляжа Изтузу ехать на маршрутке/лодке ~15–25 мин; летом есть комары у реки.',
      en: '15–25 min boat/dolmuş to İztuzu Beach; riverside mosquitoes require screens in warm evenings.',
      de: '15–25 Min. zum Strand İztuzu; abends Mückenschutz nahe dem Schilf nötig.',
      tr: 'İztuzu plajına dolmuş/tekne ile 15–25 dk sürer; yaz akşamları kanal kenarında sivrisinek olabilir.',
    },
  },
  {
    id: 'kas-kalkan',
    name: {
      ru: 'Каш и Калкан (провинция Анталья)',
      en: 'Kaş & Kalkan (Antalya Province)',
      de: 'Kaş & Kalkan (Provinz Antalya)',
      tr: 'Kaş ve Kalkan (Antalya İli)',
    },
    subAreas: {
      ru: 'Полуостров Чукурбаг, Каламар, Кышла, центр Каша',
      en: 'Çukurbağ Peninsula, Kalamar Bay, Kışla, Kaş Old Town',
      de: 'Halbinsel Çukurbağ, Kalamar-Bucht, Kışla, Altstadt Kaş',
      tr: 'Çukurbağ Yarımadası, Kalamar, Kışla, Kaş Merkez',
    },
    goals: ['villa_premium', 'investment'],
    buyPriceRangeEur: {
      ru: 'Виллы с видом €500k–€1.5M+ · 1+1 от €220k',
      en: 'Sea-view villas €500k–€1.5M+ · apts €220k+',
      de: 'Meerblick-Villen 500.000–1,5 Mio.+ € · Apt. ab 220.000 €',
      tr: 'Deniz manzaralı villalar €500k–€1.5M+ · daireler €220k+',
    },
    rentMonthlyEur: {
      ru: '€1 200–€3 000+ / мес.',
      en: '€1,200–€3,000+ / mo',
      de: '1.200–3.000+ € / Monat',
      tr: '€1.200–€3.000+ / ay',
    },
    aidatRangeEur: {
      ru: '€50–€200 / мес.',
      en: '€50–€200 / mo',
      de: '50–200 € / Mon.',
      tr: '€50–€200 / ay',
    },
    winterCharacter: {
      ru: 'В Каше круглый год живёт творческая публика, а Калкан с ноября по апрель сильно пустеет и превращается в тихие склоны.',
      en: 'Kaş center retains an active artsy winter crowd, whereas Kalkan’s hillside villa slopes turn very quiet Nov–Apr.',
      de: 'Kaş bleibt im Winter kreativ belebt, während Kalkans Villenhänge von Nov bis Apr weitgehend leer stehen.',
      tr: 'Kaş merkez kışın da canlıdır; Kalkan’daki turistik villa bölgeleri ise Kasım–Nisan arası büyük ölçüde sessizleşir.',
    },
    mahalleNote: {
      ru: 'Подача на ВНЖ и регистрация адреса идут через Antalya Göç İdaresi! Обязательно проверьте открытость квартала в списке Антальи.',
      en: 'Administratively inside Antalya Province — verify Antalya mahalle caps and apply through Antalya Göç İdaresi.',
      de: 'Verwaltungstechnisch Provinz Antalya — Antragsstellung & Quotenprüfung laufen über Antalya.',
      tr: 'İdari olarak Antalya iline bağlıdır — mahalle kotası ve ikamet işlemleri Antalya Göç İdaresi üzerinden yapılır.',
    },
    pros: {
      ru: 'Невероятная архитектура с инфинити-бассейнами, одни из самых высоких летних ставок в Турции (при наличии лицензии №7464).',
      en: 'Iconic cliffside infinity pools and highest weekly summer rental yields (if Law 7464 licensed).',
      de: 'Spektakuläre Infinity-Pool-Villen und höchste Sommer-Wochenmieten bei gültiger Lizenz.',
      tr: 'Eşsiz sonsuzluk havuzlu mimari ve ruhsatlı (7464) villalarda Türkiye’nin en yüksek yaz sezonu getirileri.',
    },
    cons: {
      ru: 'Крутые подъёмы (часто 20%+ уклон), удалённость от аэропорта (1,5–2 ч до DLM) и дефицит земли.',
      en: 'Very steep hillside roads, 90–120 min transfer from DLM Airport, and tight parking.',
      de: 'Sehr steile Hangstraßen, 1,5–2 Std. Transfer ab DLM & enge Parkverhältnisse.',
      tr: 'Çok dik yokuşlar, DLM havalimanına 1,5–2 saat mesafe ve sınırlı arsa arzı.',
    },
  },
];

export const PROPERTY_LAWS_2026: PropertyLaw2026Item[] = [
  {
    id: 'law-7464',
    tone: 'rose',
    badge: {
      ru: 'ЗАКОН № 7464 • ПОСУТОЧНАЯ АРЕНДА',
      en: 'LAW NO. 7464 • SHORT-TERM RENTALS',
      de: 'GESETZ NR. 7464 • FERIENVERMIETUNG',
      tr: '7464 SAYILI KANUN • GÜNLÜK KİRALAMA',
    },
    title: {
      ru: 'Запрет нелегальной сдачи через Airbnb/Booking на срок ≤100 дней',
      en: 'Strict Ban on Unlicensed Stays of 100 Days or Less',
      de: 'Verbot unlizenzierter Vermietung bis 100 Tage (Airbnb)',
      tr: '100 Gün Altı Turizm Amaçlı Kiralama İzin Belgesi Zorunluluğu',
    },
    summary: {
      ru: 'Если вы покупаете квартиру или виллу с расчётом сдавать туристам посуточно или понедельно (контракты ≤100 дней), с 2024–2026 гг. обязательна лицензия Минтуризма Turizm Amaçlı Kiralama İzin Belgesi с табличкой на двери.',
      en: 'Renting out a property for 100 days or less per contract requires an official Ministry of Tourism permit (İzin Belgesi) plus an exterior plaque.',
      de: 'Jede Vermietung bis 100 Tage erfordert zwingend eine Genehmigung des Tourismusministeriums samt amtlicher Plakette an der Tür.',
      tr: 'Tek seferde 100 gün ve altı kiralamalarda Kültür ve Turizm Bakanlığı’ndan Turizm Amaçlı Kiralama İzin Belgesi alınması zorunludur.',
    },
    criticalDetail: {
      ru: 'Для квартиры в обычном многоквартирном доме (apartman) нужно 100% нотариально заверенное согласие ВСЕХ остальных собственников дома. Если хотя бы один сосед против — законная посуточная сдача невозможна, а штраф начинается от сотен тысяч лир с опечатыванием.',
      en: 'For apartments inside shared buildings, obtaining a license requires 100% unanimous notarized consent from EVERY co-owner in the building. Only detached villas (or specially zoned residences) avoid neighbor veto.',
      de: 'Bei Wohnungen in Mehrfamilienhäusern ist die einstimmige notarielle Zustimmung von 100 % aller Miteigentümer Pflicht — ein Veto reicht für das Aus.',
      tr: 'Apartman dairelerinde kat maliklerinin %100 oybirliği olmadan belge alınamaz; belgesiz kiralamada ağır idari para cezası ve mühürleme uygulanır.',
    },
  },
  {
    id: 'ikamet-200k',
    tone: 'emerald',
    badge: {
      ru: 'ПОРОГ ВНЖ • $200 000 USD',
      en: 'RESIDENCY THRESHOLD • $200K',
      de: 'İKAMET-GRENZE • 200.000 USD',
      tr: 'İKAMET TAPU EŞİĞİ • $200.000',
    },
    title: {
      ru: 'ВНЖ по ТАПУ только от $200 000 и в открытом квартале',
      en: 'Property Residency Requires $200k Valuation + Open Mahalle',
      de: 'Immobilien-İkamet ab 200.000 USD im offenen Stadtteil',
      tr: 'Taşınmaz Üzerinden İkamet İçin $200.000 ve Açık Mahalle Şartı',
    },
    summary: {
      ru: 'Право на ВНЖ собственника (Taşınmaz İkamet) даёт только жилой объект (konut) с кадастровой и оценочной стоимостью не ниже $200 000 USD по курсу ЦБ Турции на день оформления ТАПУ.',
      en: 'Only residential-zoned homes (konut) whose independent appraisal AND declared TAPU deed value both exceed $200,000 USD qualify for property residency.',
      de: 'Nur Wohnimmobilien (Konut) mit einem Gutachten- und TAPU-Wert ab 200.000 USD am Kauftag berechtigen zur Eigentums-Aufenthaltserlaubnis.',
      tr: 'Yabancılara taşınmaz üzerinden ikamet izni verilebilmesi için konutun hem ekspertiz hem TAPU satış değerinin en az $200.000 USD olması gerekir.',
    },
    criticalDetail: {
      ru: 'Квартира должна находиться в открытом микрорайоне (доля иностранцев <20%). Дробить сумму (например, 2 студии по $100k) для ВНЖ нельзя — нужен один жилой объект.',
      en: 'Neighborhood foreign share must be under 20% (not a closed mahalle). You cannot combine two cheaper $100k studios to reach $200k for İkamet.',
      de: 'Der Stadtteil muss unter der 20-%-Ausländergrenze liegen. Zwei günstige Wohnungen à 100.000 USD lassen sich für İkamet nicht addieren.',
      tr: 'Mahalle %20 kotası dolmamış (açık) olmalıdır. İki adet $100k daireyi birleştirerek $200k şartı sağlanamaz.',
    },
  },
  {
    id: 'citizenship-400k',
    tone: 'cyan',
    badge: {
      ru: 'ГРАЖДАНСТВО • $400 000 USD',
      en: 'CITIZENSHIP • $400,000 USD',
      de: 'STAATSBÜRGERSCHAFT • 400.000 USD',
      tr: 'VATANDAŞLIK • $400.000 USD',
    },
    title: {
      ru: 'Турецкое гражданство за инвестиции с холдом 3 года',
      en: 'Citizenship by Investment With 3-Year Resale Lock',
      de: 'Türkische Staatsbürgerschaft ab 400.000 USD (3 Jahre Haltefrist)',
      tr: '3 Yıl Satmama Şerhiyle Yatırım Yoluyla Vatandaşlık',
    },
    summary: {
      ru: 'Порог инвестиций остаётся на уровне $400 000 USD (можно одним или несколькими объектами в жилом/коммерческом статусе) с обязательным переводом валюты через банк (Döviz Alım Belgesi).',
      en: 'The threshold remains $400,000 USD (combinable across eligible properties) backed by official bank foreign-exchange conversion receipts (DAB) and a 3-year non-sale annotation.',
      de: 'Ab 400.000 USD Immobilienwert (kombinierbar) mit amtlichem Devisenumtauschbeleg (DAB) und 3-jähriger Verkaufssperre im Grundbuch.',
      tr: 'En az $400.000 USD değerinde taşınmaz alımı, Döviz Alım Belgesi (DAB) ve tapuya 3 yıl satmama şerhi konularak başvuru yapılabilir.',
    },
    criticalDetail: {
      ru: 'Объект нельзя покупать у иностранца, который сам получил по нему гражданство ранее, и его нельзя продавать в течение 3 лет после регистрации обременения в ТАПУ.',
      en: 'Resale is locked for 3 years, and you cannot buy a property previously used by another foreigner to obtain Turkish citizenship.',
      de: 'Immobilien, die schon einmal für eine Einbürgerung genutzt wurden, sind für ein zweites Verfahren gesperrt.',
      tr: 'Taşınmaz daha önce başka bir yabancının vatandaşlık başvurusunda kullanılmamış olmalıdır.',
    },
  },
  {
    id: 'tapu-iskan-costs',
    tone: 'amber',
    badge: {
      ru: 'ОФОРМЛЕНИЕ И ТЕХПАСПОРТ',
      en: 'TAXES & İSKAN PERMIT',
      de: 'NEBENKOSTEN & İSKAN',
      tr: 'TAPU HARCI VE İSKAN',
    },
    title: {
      ru: 'Налог Tapu Harcı 4%, обязательный Ekspertiz и проверка İskan',
      en: '4% Title Deed Tax, Mandatory Appraisal & Final İskan Check',
      de: '4 % Grunderwerbsteuer (Tapu Harcı), Pflichtgutachten & İskan',
      tr: '%4 Tapu Harcı, Ekspertiz Zorunluluğu ve İskan Kontrolü',
    },
    summary: {
      ru: 'Для любого иностранного покупателя обязательны: оценка лицензированного эксперта SPK (Ekspertiz), справка о продаже валюты банку (Döviz Alım Belgesi), присяжный переводчик на сделке и страховка от землетрясений DASK.',
      en: 'Every foreign buyer requires an independent SPK appraisal report, a central-bank currency conversion certificate (DAB), a sworn translator at the Land Registry, and active DASK earthquake insurance.',
      de: 'Jeder ausländische Käufer benötigt ein SPK-Wertgutachten, die Devisenbescheinigung DAB, einen vereidigten Übersetzer beim Grundbuchamt sowie die Erdbebenversicherung DASK.',
      tr: 'Yabancı alıcı işlemlerinde SPK lisanslı ekspertiz raporu, Döviz Alım Belgesi (DAB), yeminli tercüman ve DASK poliçesi zorunludur.',
    },
    criticalDetail: {
      ru: 'Отдельно проверяйте İskan (Yapı Kullanma İzin Belgesi — акт ввода здания в эксплуатацию). Дом без İskan считается «стройкой» — в нём могут действовать повышенные строительные тарифы на воду и электричество и есть риск сноса при нарушениях проекта.',
      en: 'Verify the building’s final occupancy certificate (İskan). Homes without İskan sit legally as "unfinished construction" and often pay punishing industrial electricity/water tariffs.',
      de: 'Ohne Bauabnahme (İskan) gilt das Gebäude rechtlich als Rohbau mit teureren Baustrom-/Wassertarifen und rechtlichen Risiken.',
      tr: 'Yapı Kullanma İzin Belgesi (İskan) olmayan binalarda şantiye elektrik/su tarifesi uygulanabilir ve kat mülkiyeti tesis edilemez.',
    },
  },
];

export const DUE_DILIGENCE_CHECKLIST: DueDiligenceCheckItem[] = [
  {
    id: 'check-yetki',
    title: {
      ru: '1. Лицензия агентства (Taşınmaz Ticareti Yetki Belgesi)',
      en: '1. Licensed Broker ID (Taşınmaz Ticareti Yetki Belgesi)',
      de: '1. Maklerlizenz prüfen (Taşınmaz Ticareti Yetki Belgesi)',
      tr: '1. Emlak İşletmesi Yetki Belgesi Kontrolü',
    },
    detail: {
      ru: 'Не передавайте задаток частным посредникам «из чата без офиса». Проверьте номер сертификата Минторговли и наличие официального юрлица.',
      en: 'Never wire deposits to unverified chat middlemen — confirm the agency’s Ministry of Trade license number.',
      de: 'Zahlen Sie niemals Anzahlungen an unlizenzierte Chat-Vermittler ohne Handelsregister- und Maklernachweis.',
      tr: 'Yetki belgesi ve vergi kaydı olmayan kayıt dışı aracılara kesinlikle kapora göndermeyin.',
    },
  },
  {
    id: 'check-iskan',
    title: {
      ru: '2. Финальный техпаспорт здания İskan и статус Kat Mülkiyeti',
      en: '2. Occupancy Permit (İskan) & Kat Mülkiyeti Status',
      de: '2. Bauabnahme (İskan) & Grundbuch-Status Kat Mülkiyeti',
      tr: '2. Yapı Kullanma İzin Belgesi (İskan) ve Kat Mülkiyeti',
    },
    detail: {
      ru: 'Убедитесь, что в ТАПУ стоит Kat Mülkiyeti (полная собственность сданного дома), а не только Kat İrtifakı (долевое на этапе стройки) или Arsa (голая земля).',
      en: 'Confirm the title deed specifies Kat Mülkiyeti (completed residential property) with İskan issued, not bare land (Arsa).',
      de: 'Im Grundbuch sollte Kat Mülkiyeti mit erteiltem İskan stehen — nicht bloß Arsa (Baugrund) oder unfertiger Baustatus.',
      tr: 'Tapuda taşınmazın niteliğinin "Arsa" değil, İskanı alınmış "Kat Mülkiyeti / Mesken" olduğunu teyit edin.',
    },
  },
  {
    id: 'check-takiyidat',
    title: {
      ru: '3. Выписка об отсутствии долгов и арестов (Takiyidat / İpotek)',
      en: '3. Encumbrance Search (İpotek / Haciz / Takiyidat)',
      de: '3. Lastenfreiheit im Grundbuch (İpotek / Haciz)',
      tr: '3. Tapuda İpotek, Haciz veya Şerh (Takiyidat) Sorgusu',
    },
    detail: {
      ru: 'Независимый адвокат или проверка в Кадастре покажет, не заложена ли квартира банку за долги застройщика и нет ли судебного ареста.',
      en: 'Your independent lawyer checks the Land Registry extract for developer mortgages (ipotek) or tax freezes (haciz).',
      de: 'Ein unabhängiger Anwalt prüft den Grundbuchauszug auf Hypotheken (İpotek) oder gerichtliche Pfändungen (Haciz).',
      tr: 'Tapu dairesinden taşınmaz üzerinde banka ipoteği, vergi haczi veya aile konutu şerhi olup olmadığı kontrol edilmelidir.',
    },
  },
  {
    id: 'check-mahalle',
    title: {
      ru: '4. Проверка квоты 20% иностранцев в квартале (для ВНЖ)',
      en: '4. 20% Foreign District Quota Check (if Buying for İkamet)',
      de: '4. 20-%-Ausländerquote im Viertel prüfen (für İkamet)',
      tr: '4. Yabancı Alıcılar İçin %20 Kapalı Mahalle Kontrolü',
    },
    detail: {
      ru: 'Даже за $250 000 объект в закрытом квартале (например, части Чалыша) не даст первичный ВНЖ. Сверьте точный код mahalle на goc.gov.tr.',
      en: 'Even a $250k villa inside a closed neighborhood yields no first-time İkamet — verify exact mahalle codes on goc.gov.tr.',
      de: 'Auch eine 250.000-USD-Villa in einer gesperrten Mahalle bringt kein Erst-İkamet. Vorab exakt prüfen.',
      tr: 'Değeri $200.000 üzerinde olsa dahi kapalı mahallelerde yabancı alıcıya ilk ikamet izni verilmez.',
    },
  },
  {
    id: 'check-tkgm',
    title: {
      ru: '5. Сверка границ на кадастровой карте TKGM Parsel Sorgu',
      en: '5. Official Boundary Match via TKGM Parsel Sorgu',
      de: '5. Grundstücksgrenzen über TKGM Parsel Sorgu abgleichen',
      tr: '5. TKGM Parsel Sorgu Üzerinden Ada/Parsel Teyidi',
    },
    detail: {
      ru: 'Сравните номер Ada / Parsel на объекте с госкартой: иногда продавец показывает ухоженный сад или бассейн, стоящий на муниципальной земле.',
      en: 'Match the deed’s Ada/Parsel numbers online — occasionally pools or gardens sit outside the legal parcel boundary.',
      de: 'Gleichen Sie Ada/Parsel online ab — teils ragen Gärten oder Pools über die eigentliche Grundstücksgrenze hinaus.',
      tr: 'Gösterilen evin veya bahçenin/havuzun tapudaki Ada/Parsel sınırları içinde kaldığını TKGM üzerinden doğrulayın.',
    },
  },
  {
    id: 'check-rental-notary',
    title: {
      ru: '6. При аренде: нотариальный договор (Noter) + проверка айдата',
      en: '6. For Rentals: Notarized Kira Sözleşmesi & Written Aidat Cap',
      de: '6. Bei Miete: Notarieller Mietvertrag & Aidat-Klärung',
      tr: '6. Kiralamada Noter Onaylı Sözleşme ve Aidat Tutarı',
    },
    detail: {
      ru: 'При долгосрочной аренде требуйте присутствия реального собственника по ТАПУ, заверения у нотариуса и перевода счётчиков (Abonelik) на ваше имя.',
      en: 'Ensure the signatory actually matches the TAPU owner, notarize the lease if needed for utilities, and clarify monthly Aidat fees upfront.',
      de: 'Prüfen Sie die Identität des Vermieters anhand des TAPU, lassen Sie den Vertrag notariell beglaubigen und klären Sie die Nebenkosten.',
      tr: 'Kontratı mülk sahibiyle yapın; abonelik ve ikamet uzatma için noter onayı ve aylık site aidatı tutarını yazılı alın.',
    },
  },
];

export const SEARCH_CHANNELS: SearchChannelItem[] = [
  {
    id: 'sahibinden',
    badge: {
      ru: '№1 БАЗА В ТУРЦИИ',
      en: '#1 TURKISH PORTAL',
      de: 'NR. 1 IN DER TÜRKEI',
      tr: 'TÜRKİYE’NİN ANA PORTALI',
    },
    name: 'Sahibinden.com',
    url: 'https://www.sahibinden.com',
    description: {
      ru: 'Крупнейший классифайд Турции по продаже и долгосрочной аренде квартир и вилл (аналог Avito/Immoscout).',
      en: 'Turkey’s dominant classifieds portal for both buying homes and long-term rentals across Muğla and Antalya.',
      de: 'Das mit Abstand größte Immobilienportal der Türkei für Kauf und Langzeitmiete in Muğla & Antalya.',
      tr: 'Muğla ve Antalya’da satılık ve uzun dönem kiralık ilanlarının büyük çoğunluğunun yer aldığı ana ilan platformu.',
    },
    tip: {
      ru: 'Из-за защиты от ботов сайт часто не открывается с зарубежных IP — надёжнее заходить уже из Турции или с турецким IP.',
      en: 'Strict anti-bot rules frequently block overseas IP addresses — it works best once inside Turkey.',
      de: 'Aufgrund strenger Bot-Sperren oft nur mit türkischer IP-Adresse stabil erreichbar.',
      tr: 'Yurt dışı erişimlerinde güvenlik doğrulaması isteyebilir; filtrede yetkili emlak ofislerini seçin.',
    },
  },
  {
    id: 'hepsiemlak',
    badge: {
      ru: 'АЛЬТЕРНАТИВНЫЕ БАЗЫ',
      en: 'LOCAL LISTINGS',
      de: 'ALTERNATIV-PORTALE',
      tr: 'EMLAK PORTALLARI',
    },
    name: 'Hepsiemlak.com / Emlakjet',
    url: 'https://www.hepsiemlak.com',
    description: {
      ru: 'Вторая по величине база объявлений от застройщиков и агентств, обычно открывается легче из Европы и РФ.',
      en: 'Major Turkish property portals featuring verified broker listings that usually load cleanly from abroad.',
      de: 'Zweitgrößte türkische Immobilienportale, die meist problemlos auch aus Europa aufrufbar sind.',
      tr: 'Doğrulanmış emlak danışmanlarının ilanlarını inceleyebileceğiniz ulusal gayrimenkul platformları.',
    },
    tip: {
      ru: 'Отбирайте объявления с пометкой от собственника (Sahibinden) или с указанным номером лицензии агентства.',
      en: 'Filter listings showing verified broker credentials and real Ada/Parsel references.',
      de: 'Achten Sie auf verifizierte Maklerkonten und realistische Quadratmeterpreise.',
      tr: 'İlanlarda Yetki Belgesi numarasını ve brüt/net metrekare farkını mutlaka karşılaştırın.',
    },
  },
  {
    id: 'tkgm-parsel',
    badge: {
      ru: 'ГОСКАДАСТР ОНЛАЙН',
      en: 'OFFICIAL LAND CADASTRE',
      de: 'AMTLICHES KATASTER',
      tr: 'RESMÎ PARSEL SORGULAMA',
    },
    name: 'TKGM Parsel Sorgulama',
    url: 'https://parselsorgu.tkgm.gov.tr',
    description: {
      ru: 'Бесплатный государственный портал Земельного кадастра Турции: проверка точных границ, площади и категории земли по номеру парселя.',
      en: 'Free official Turkish Land Registry GIS map to verify legal boundaries, exact m² lot area, and land zoning before viewing.',
      de: 'Kostenlose staatliche Katasterkarte zur Prüfung exakter Grundstücksgrenzen, Fläche und Widmung.',
      tr: 'Tapu ve Kadastro Genel Müdürlüğü’nün resmi haritası üzerinden ada/parsel, yüzölçümü ve nitelik kontrolü.',
    },
    tip: {
      ru: 'Всегда просите у продавца İl / İlçe / Mahalle / Ada / Parsel — проверка занимает 1 минуту.',
      en: 'Ask any seller for İl / İlçe / Mahalle / Ada / Parsel numbers and inspect the satellite boundary.',
      de: 'Lassen Sie sich vorab İl / İlçe / Mahalle / Ada / Parsel geben und prüfen Sie die Lage selbst.',
      tr: 'Satıcıdan İl / İlçe / Mahalle / Ada / Parsel bilgilerini isteyip uydudan sınırları kontrol edin.',
    },
  },
  {
    id: 'hotels-short-term',
    badge: {
      ru: 'ЕСЛИ НУЖНО НА 1–4 НЕДЕЛИ',
      en: 'SHORT VACATION STAYS',
      de: 'KURZZEIT-URLAUB (≤30 TAGE)',
      tr: 'KISA DÖNEM TATİL KONAKLAMA',
    },
    name: 'Dalaman Hotels & Villa Gateways',
    description: {
      ru: 'Если ваша цель — отпуск на 5–21 день, а не покупка или годовой контракт: переходите в раздел отелей и лицензированных вилл с оплатой на месте.',
      en: 'Looking for a 5–21 day holiday villa or resort rather than a 12-month lease? Switch to our dedicated Accommodation & Hotels gateway.',
      de: 'Für 1–3 Wochen Urlaub statt Jahresmiete: Nutzen Sie unseren separaten Bereich für Hotels & lizenzierte Ferienvillen.',
      tr: 'Yıllık kiralama yerine 5–21 günlük tatil oteli veya ruhsatlı villa arıyorsanız Konaklama sayfamıza geçebilirsiniz.',
    },
    tip: {
      ru: 'Вся короткая аренда через наш раздел отелей работает с учётом закона Турции №1618 (Otelz / Booking).',
      en: 'Includes legal Turkey-IP Otelz.com and international Booking.com gateways.',
      de: 'Inklusive legaler Otelz.com- (vor Ort) und Booking.com-Anbindung.',
      tr: 'Otelz.com ve Booking.com seçenekleri ilgili konaklama rehberinde toplanmıştır.',
    },
  },
];

export const REAL_ESTATE_FAQS: RealEstateFaq[] = [
  {
    id: 'faq-7464-airbnb',
    question: {
      ru: 'Можно ли купить квартиру в Фетхие в обычном доме и сдавать её посуточно на Airbnb?',
      en: 'Can I buy a regular apartment in Fethiye and rent it nightly on Airbnb in 2026?',
      de: 'Darf man eine normale Wohnung in Fethiye 2026 kurzzeitig über Airbnb vermieten?',
      tr: 'Fethiye’de normal bir apartman dairesini 2026’da Airbnb üzerinden günlük kiraya verebilir miyim?',
    },
    answer: {
      ru: 'Без выполнения Закона №7464 — нет. Для любой аренды сроком 100 дней и меньше требуется государственная лицензия Минтуризма (Turizm Amaçlı Kiralama İzin Belgesi). В многоквартирном доме её выдают только при 100% нотариальном согласии всех остальных собственников квартир в здании. На практике проще и законнее либо покупать отдельную виллу, либо сдавать квартиру в долгий срок (от 101+ дня / на год) по обычному договору.',
      en: 'Not without complying with Law No. 7464. Any lease of 100 days or shorter legally requires a Ministry of Tourism permit (İzin Belgesi), which inside a shared apartment building demands 100% notarized approval from every fellow homeowner. Without unanimous consent, you can only rent long-term (>100 days per contract).',
      de: 'Nicht ohne Einhaltung von Gesetz Nr. 7464. Jede Vermietung von 100 Tagen oder weniger benötigt die offizielle Tourismuslizenz — und in Mehrfamilienhäusern das einstimmige Notar-Votum von 100 % aller Miteigentümer. Alternativ bleibt die klassische Langzeitvermietung über 100 Tage.',
      tr: '7464 sayılı kanun uyarınca tek seferde 100 gün ve altı kiralamalar için Turizm Amaçlı Kiralama İzin Belgesi zorunludur ve apartmanlarda tüm kat maliklerinin %100 oybirliği gerekir. Bu şart sağlanamıyorsa yalnızca 100 günden uzun süreli sözleşme yapılabilir.',
    },
  },
  {
    id: 'faq-two-apts-200k',
    question: {
      ru: 'Если купить две дешёвые квартиры по $100 000, дадут ли ВНЖ по сумме $200 000?',
      en: 'If I buy two $100,000 apartments, do they combine to meet the $200,000 residency limit?',
      de: 'Reichen zwei günstige Wohnungen à 100.000 USD zusammen für die 200.000-USD-İkamet-Grenze?',
      tr: '$100.000 değerinde iki ayrı daire alarak toplamda $200.000 ile ikamet izni alınabilir mi?',
    },
    answer: {
      ru: 'Нет. В отличие от программы гражданства за $400 000 (где допускается объединение нескольких объектов), для получения ВНЖ по ТАПУ (Taşınmaz İkamet) требуется ОДИН жилой объект (konut) стоимостью не менее $200 000 USD по оценке и в свидетельстве о собственности, расположенный в открытом квартале.',
      en: 'No. Unlike the $400,000 citizenship-by-investment rule (which allows combining properties), property residency (Taşınmaz İkamet) requires a SINGLE residential unit appraised and registered at $200,000+ USD inside an open mahalle.',
      de: 'Nein. Anders als bei der 400.000-USD-Einbürgerung verlangt das Eigentums-İkamet eine EINZELNE Wohnimmobilie mit mindestens 200.000 USD Wert in einem offenen Stadtteil.',
      tr: 'Hayır. Vatandaşlık için birden fazla taşınmaz toplanabilse de ikamet izni için tek bir konutun ekspertiz ve satış bedelinin $200.000 USD’yi aşması şarttır.',
    },
  },
  {
    id: 'faq-rent-upfront-budget',
    question: {
      ru: 'Сколько денег нужно приготовить «на руках» в день подписания долгосрочной аренды?',
      en: 'How much upfront cash is required on move-in day for a long-term Turkish lease?',
      de: 'Wie viel Startkapital muss man beim Einzug in eine Langzeitmiete bereithalten?',
      tr: 'Uzun dönem ev kiralarken sözleşme günü elde toplam ne kadar bütçe hazır olmalıdır?',
    },
    answer: {
      ru: 'Обычно закладывают 3–4 месячные ставки сразу: 1-й месяц аренды + возвратный страховой депозит (1 или 2 месяца — особенно для мебелированных квартир иностранцам) + комиссия агентства (1 месяц + 20% KDV). Дополнительно идут услуги нотариуса (~€120–€180) и возвратные депозиты при оформлении счётчиков воды/электричества на ваше имя.',
      en: 'Budget roughly 3 to 4 times the monthly rent upfront: Month 1 rent + refundable security deposit (1–2 months, commonly 2 months for furnished foreign leases) + agency commission (1 month + 20% VAT), plus notary fees (~€120–€180) and utility subscription deposits.',
      de: 'Kalkulieren Sie zum Einzug etwa 3 bis 4 Monatsmieten ein: 1. Monatsmiete + Kaution (meist 1–2 Mieten) + Maklercourtage (1 Miete + 20 % MwSt.) plus Notarkosten (~120–180 €) und Zählerkautionen.',
      tr: 'Genellikle kira bedelinin 3–4 katı başlangıç bütçesi gerekir: ilk ay kirası + 1 veya 2 aylık depozito + emlak komisyonu (1 kira + %20 KDV) ve abonelik/noter giderleri.',
    },
  },
  {
    id: 'faq-iskan',
    question: {
      ru: 'Что такое İskan (Искан) и чем опасна покупка квартиры без него?',
      en: 'What is İskan and why is buying an apartment without it risky?',
      de: 'Was bedeutet İskan und warum ist ein Wohnungskauf ohne İskan riskant?',
      tr: 'İskan (Yapı Kullanma İzin Belgesi) nedir ve iskansız daire almak neden risklidir?',
    },
    answer: {
      ru: 'İskan (Yapı Kullanma İzin Belgesi) — это финальный акт муниципалитета о том, что дом построен в соответствии с утверждённым проектом и сдан в эксплуатацию. Без него здание юридически остаётся «стройплощадкой»: жильцы платят повышенный коммерческий/строительный тариф за электричество (şantiye elektriği) и воду, а в худшем случае при грубых нарушениях застройщиком норм возможны штрафы или проблемы с подключением счётчиков.',
      en: 'İskan is the municipality’s final habitation permit certifying the building matches its approved blueprint. Without İskan, residents pay inflated construction-rate electricity/water (şantiye tarifesi) and cannot register clean individual Kat Mülkiyeti deeds.',
      de: 'Der İskan ist die amtliche Bauabnahme. Ohne ihn gilt das Haus als Baustelle — mit deutlich teurerem Baustrom-/Wassertarif und Risiken bei behördlichen Kontrollen.',
      tr: 'İskan (Yapı Kullanma İzin Belgesi), binanın projesine uygun tamamlandığını gösteren ruhsattır. İskansız yapılarda şantiye elektrik/su tarifesi uygulanabilir ve kat mülkiyetine geçilemez.',
    },
  },
  {
    id: 'faq-aidat',
    question: {
      ru: 'Что такое «Айдат» (Aidat) и почему в Гёджеке он намного выше, чем в центре Фетхие?',
      en: 'What is Aidat and why does it vary from €20 in Fethiye to €250+ in Göcek?',
      de: 'Was ist das Hausgeld „Aidat“ und warum ist es in Göcek deutlich höher als in Fethiye?',
      tr: 'Aidat nedir ve neden Fethiye merkezdeki apartman ile Göcek sitesi arasında bu kadar fark vardır?',
    },
    answer: {
      ru: 'Айдат — обязательный ежемесячный взнос жильцов на обслуживание общей территории (чистка бассейна, охрана 24/7, садовник, лифт, освещение). В обычном городском доме Даламана или Фетхие без бассейна он символический (€15–€30), а в охраняемых резиденциях Гёджека или крупных вилловых комплексах Оваджика с большим бассейном и садовниками достигает €120–€350 в месяц круглый год, даже если вы живёте там 1 месяц летом.',
      en: 'Aidat is the mandatory monthly HOA maintenance fee covering shared pools, gardens, elevators, and security. A plain town apartment in Dalaman may charge €15–€30/month, whereas gated marina complexes in Göcek charge €120–€350/month year-round whether the unit is occupied or empty.',
      de: 'Aidat ist das monatliche Hausgeld für Pool, Garten, Aufzug und Sicherheitsdienst. Während Stadtwohnungen oft nur 15–30 € kosten, fallen in Gated-Anlagen von Göcek ganzjährig 120–350 €/Monat an.',
      tr: 'Aidat; havuz, bahçe, asansör ve güvenlik gibi ortak alanların aylık bakım ücretidir. Şehir içi apartmanlarda düşükken, havuzlu sitelerde ve Göcek’te yıl boyu yüksek tutarlara ulaşabilir.',
    },
  },
  {
    id: 'faq-net-brut',
    question: {
      ru: 'Почему турецкая квартира «100 м²» на просмотре оказывается меньше европейской «100 м²»?',
      en: 'Why does a Turkish “100 m²” listing feel noticeably smaller than 100 m² in Europe?',
      de: 'Warum wirkt eine türkische „100-m²“-Wohnung spürbar kleiner als 100 m² in Deutschland?',
      tr: 'İlanlardaki Brüt m² ile Net m² arasında neden %20–30 fark çıkar?',
    },
    answer: {
      ru: 'В Турции застройщики и агентства почти всегда указывают брутто-площадь (Brüt m²) — она включает толщину наружных и внутренних стен, балконы и даже долю лестничной площадки/лифта. Реальная жилая площадь внутри комнат (Net m²) обычно на 20–30% меньше: например, заявленные 100 м² брутто на деле дают около 72–78 м² чистого пространства.',
      en: 'Turkish listings headline gross area (Brüt m²), which includes exterior walls, balconies, and a share of shared stairwells. Actual usable interior floor space (Net m²) is typically 20–30% smaller (e.g., 100 m² brüt ≈ 72–78 m² net).',
      de: 'In der Türkei wird fast immer die Bruttofläche (Brüt m²) inklusive Außenwänden, Balkonen und Treppenhaus-Anteil angegeben. Die echte Wohnfläche (Net m²) ist meist 20–30 % kleiner.',
      tr: 'İlanlarda öne çıkarılan Brüt m² duvarları, balkonları ve ortak alan payını da içerir; gerçek kullanılabilir iç alan (Net m²) genellikle %20–30 daha düşüktür.',
    },
  },
];
