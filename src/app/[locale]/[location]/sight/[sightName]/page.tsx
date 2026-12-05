import React from 'react';
import fs from 'fs';
import path from 'path';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/app/components/Header';
import { FaHome, FaCity, FaHistory, FaChevronRight, FaCalendarAlt, FaLandmark, FaTicketAlt } from 'react-icons/fa';
import Footer from '@/app/components/Footer';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { buildPageMetadata } from '@/lib/seo';

import { remark } from 'remark';
import html from 'remark-html';
import { localizeMarkdownLinks } from '@/lib/legacy-redirects';
import InlineYoutubeFacade from '@/app/components/InlineYoutubeFacade';

async function getSightData(location: string, sightName: string, locale: string) {
    const possiblePaths = [
        path.join(process.cwd(), 'content', 'locations', location, 'ruine', sightName),
        path.join(process.cwd(), 'content', 'locations', location, 'ruines', sightName),
        path.join(process.cwd(), 'content', 'locations', location, 'todo', sightName),
        path.join(process.cwd(), 'content', 'locations', location, sightName)
    ];

    let sightDirectory: string | null = null;

    for (const dirPath of possiblePaths) {
        if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
            sightDirectory = dirPath;
            break;
        }
    }

    if (!sightDirectory) {
        return null;
    }

    try {
        const files = fs.readdirSync(sightDirectory);

        let textFile = files.find(file => file.toLowerCase() === `${sightName.toLowerCase()}.${locale}.txt`);
        if (!textFile) {
            textFile = files.find(file => file.toLowerCase() === `${sightName.toLowerCase()}.txt`);
        }
        if (!textFile) {
            textFile = files.find(file => file.endsWith('.txt'));
        }
        let description = '';
        let title = sightName;

        if (textFile) {
            const textContent = fs.readFileSync(path.join(sightDirectory, textFile), 'utf8');
            const lines = textContent.split('\n');
            title = lines[0] || sightName;
            const rawDescription = lines.slice(1).join('\n').trim();

            const processedContent = await remark()
                .use(html as any)
                .process(rawDescription);
            description = localizeMarkdownLinks(processedContent.toString(), locale);
        }

        const pathSegment = sightDirectory.includes('ruine') ? 'ruine' :
                          sightDirectory.includes('ruines') ? 'ruines' :
                          sightDirectory.includes('todo') ? 'todo' : '';

        const images = files
            .filter(file => file.match(/\.(jpg|jpeg|png|webp)$/i))
            .map(file => `/api/images/locations/${location}/${pathSegment}/${sightName}/${file}`);

        return {
            title,
            description,
            images,
            sightName
        };
    } catch (error) {
        console.error(`Could not read sight data for ${location}/${sightName}:`, error);
        return null;
    }
}

type SightPageProps = {
    params: {
        locale: string;
        location: string;
        sightName: string;
    }
}

const uiTextsByLocale: Record<string, any> = {
    ru: {
        home: 'Главная',
        sights: 'Достопримечательности',
        quick_facts: 'Историческая сводка',
        era_label: 'Эпоха / Период:',
        era_val: 'Античность / Ликийский союз',
        type_label: 'Тип объекта:',
        type_val: 'Исторический памятник',
        adm_label: 'Вход:',
        adm_val: 'Museum Pass / Свободный',
        gmaps: 'Открыть на Google Maps',
        surr: 'Окрестности',
        surr_desc: 'Этот объект находится недалеко от других живописных мест региона.',
        explore: 'Исследовать'
    },
    en: {
        home: 'Home',
        sights: 'Sights & Ruins',
        quick_facts: 'Quick Facts',
        era_label: 'Era / Period:',
        era_val: 'Antiquity / Lycian League',
        type_label: 'Type:',
        type_val: 'Historical Monument',
        adm_label: 'Admission:',
        adm_val: 'Museum Pass / Free',
        gmaps: 'Open on Google Maps',
        surr: 'Surroundings',
        surr_desc: 'This site is located near other scenic landmarks across the region.',
        explore: 'Explore'
    },
    de: {
        home: 'Startseite',
        sights: 'Sehenswürdigkeiten',
        quick_facts: 'Historische Übersicht',
        era_label: 'Epoche / Periode:',
        era_val: 'Antike / Lykischer Bund',
        type_label: 'Objekttyp:',
        type_val: 'Historisches Denkmal',
        adm_label: 'Eintritt:',
        adm_val: 'Museum Pass / Frei',
        gmaps: 'Auf Google Maps öffnen',
        surr: 'Umgebung',
        surr_desc: 'Dieses Objekt befindet sich in der Nähe weiterer Attraktionen in der Region.',
        explore: 'Erkunden'
    },
    tr: {
        home: 'Ana Sayfa',
        sights: 'Görülecek Yerler',
        quick_facts: 'Kısa Özet',
        era_label: 'Dönem:',
        era_val: 'Antik Çağ / Likya Birliği',
        type_label: 'Anıt Türü:',
        type_val: 'Tarihi ve Kültürel Anıt',
        adm_label: 'Giriş Ücreti:',
        adm_val: 'Müzekart / Ücretsiz',
        gmaps: 'Google Haritalarda Aç',
        surr: 'Çevresi',
        surr_desc: 'Bu tarihi alan, bölgedeki diğer ilgi çekici noktalara yakın mesafededir.',
        explore: 'Keşfet'
    }
};

// SOURCE [05.12.2026]:
// - Kapıkargın Kükürt (36.7257, 28.8131; +27–28 °C, 17 минералов, 42 га, ~60–100 TL) — Dalaman Belediyesi (URL: https://www.dalaman.bel.tr) и OpenStreetMap Nominatim (URL: https://nominatim.openstreetmap.org).
// - Dalaman Çayı Akköprü Rafting (36.9510, 28.9191; Grade 3–4, 12 км) — OpenStreetMap Nominatim (URL: https://nominatim.openstreetmap.org).
// - Dalaman Tren Garı / TİGEM (Ege Mah., Enver Özdemir Cad., 1905–1908 гг.) — TİGEM Dalaman (URL: https://www.tigem.gov.tr) и Anadolu Ajansı (URL: https://www.aa.com.tr).
const sightFactsOverrides: Record<
    string,
    Record<
        string,
        {
            quick_facts: string;
            era_label: string;
            era_val: string;
            type_label: string;
            type_val: string;
            adm_label: string;
            adm_val: string;
            mapsQuery: string;
        }
    >
> = {
    kukurt: {
        ru: {
            quick_facts: 'Паспорт источника',
            era_label: 'Лучший сезон:',
            era_val: 'Октябрь – Май (зимовка, +27…+28 °C)',
            type_label: 'Тип объекта:',
            type_val: 'Тёплая серная речка • 17 минералов',
            adm_label: 'Вход:',
            adm_val: 'Муниципальный (~60–100 TL) + дикая зона',
            mapsQuery: '36.7257,28.8131',
        },
        en: {
            quick_facts: 'Spring Quick Facts',
            era_label: 'Best Season:',
            era_val: 'Oct – May (Winter & Shoulder, 27–28 °C)',
            type_label: 'Type:',
            type_val: 'Warm Sulfur River • 17 Minerals',
            adm_label: 'Admission:',
            adm_val: 'Municipal (~60–100 TL) + Wild Spots',
            mapsQuery: '36.7257,28.8131',
        },
        de: {
            quick_facts: 'Quellen-Übersicht',
            era_label: 'Beste Zeit:',
            era_val: 'Okt – Mai (Winter-Highlight, 27–28 °C)',
            type_label: 'Typ:',
            type_val: 'Warmer Schwefelfluss • 17 Mineralien',
            adm_label: 'Eintritt:',
            adm_val: 'Gemeindepark (~60–100 TL) + Naturbereich',
            mapsQuery: '36.7257,28.8131',
        },
        tr: {
            quick_facts: 'Kaplıca Özeti',
            era_label: 'En İyi Sezon:',
            era_val: 'Ekim – Mayıs (Kışın İdeal, 27–28 °C)',
            type_label: 'Tür:',
            type_val: 'Sıcak Kükürt Suyu • 17 Mineral',
            adm_label: 'Giriş:',
            adm_val: 'Belediye (~60–100 TL) + Doğal Alan',
            mapsQuery: '36.7257,28.8131',
        },
    },
    river: {
        ru: {
            quick_facts: 'Паспорт реки',
            era_label: 'Сезон сплавов:',
            era_val: 'Апрель – Ноябрь (12 км)',
            type_label: 'Тип объекта:',
            type_val: 'Горная река и каньон (Grade 3–4)',
            adm_label: 'Доступ:',
            adm_val: 'Свободный (рафтинг-туры платно)',
            mapsQuery: '36.9510,28.9191',
        },
        en: {
            quick_facts: 'River Quick Facts',
            era_label: 'Rafting Season:',
            era_val: 'April – November (12 km)',
            type_label: 'Type:',
            type_val: 'Mountain River & Canyon (Grade 3–4)',
            adm_label: 'Access:',
            adm_val: 'Free Viewpoints (Guided Rafting Paid)',
            mapsQuery: '36.9510,28.9191',
        },
        de: {
            quick_facts: 'Fluss-Übersicht',
            era_label: 'Rafting-Saison:',
            era_val: 'April – November (12 km)',
            type_label: 'Typ:',
            type_val: 'Gebirgsfluss & Canyon (Grad 3–4)',
            adm_label: 'Zugang:',
            adm_val: 'Frei (Rafting-Touren kostenpflichtig)',
            mapsQuery: '36.9510,28.9191',
        },
        tr: {
            quick_facts: 'Nehir Özeti',
            era_label: 'Rafting Sezonu:',
            era_val: 'Nisan – Kasım (12 km)',
            type_label: 'Tür:',
            type_val: 'Dağ Nehri ve Kanyon (Zorluk 3–4)',
            adm_label: 'Erişim:',
            adm_val: 'Ücretsiz (Rafting Turları Ücretli)',
            mapsQuery: '36.9510,28.9191',
        },
    },
    railstation: {
        ru: {
            quick_facts: 'Паспорт объекта',
            era_label: 'Эпоха:',
            era_val: 'Начало XX века (1905–1908 гг.)',
            type_label: 'Адрес / Локация:',
            type_val: 'Ege Mah., Enver Özdemir Cad. (TİGEM)',
            adm_label: 'Доступ:',
            adm_val: 'Бесплатно снаружи (через КПП охраны TİGEM)',
            mapsQuery: 'Dalaman TIGEM Tren Gari',
        },
        en: {
            quick_facts: 'Landmark Facts',
            era_label: 'Era:',
            era_val: 'Early 20th Century (1905–1908)',
            type_label: 'Location:',
            type_val: 'Ege Mah., Enver Özdemir Cad. (TİGEM)',
            adm_label: 'Access:',
            adm_val: 'Free Exterior / Gardens (via TİGEM Gate)',
            mapsQuery: 'Dalaman TIGEM Tren Gari',
        },
        de: {
            quick_facts: 'Objekt-Übersicht',
            era_label: 'Epoche:',
            era_val: 'Frühes 20. Jh. (1905–1908)',
            type_label: 'Adresse:',
            type_val: 'Ege Mah., Enver Özdemir Cad. (TİGEM)',
            adm_label: 'Zugang:',
            adm_val: 'Außenbereich frei (über TİGEM-Pforte)',
            mapsQuery: 'Dalaman TIGEM Tren Gari',
        },
        tr: {
            quick_facts: 'Yapı Özeti',
            era_label: 'Dönem:',
            era_val: '20. Yüzyıl Başı (1905–1908)',
            type_label: 'Konum:',
            type_val: 'Ege Mah., Enver Özdemir Cad. (TİGEM)',
            adm_label: 'Giriş:',
            adm_val: 'Dış Cephe & Bahçe Ücretsiz (Güvenlik İzniyle)',
            mapsQuery: 'Dalaman TIGEM Tren Gari',
        },
    },
};

const kukurtVideoCopy: Record<string, { badge: string; title: string; subtitle: string; watch: string; play: string; note: string }> = {
    ru: {
        badge: 'Видеообзор • Капыкаргын Кюкюрт',
        title: 'Как выглядит тёплая серная речка Кюкюрт вживую',
        subtitle: 'Реальная прогулка по комплексу Kapıkargın Kükürt Kaplıcası: видно проточную бирюзовую речку, спуск к воде и атмосферу зимнего купания.',
        watch: 'Открыть на YouTube',
        play: 'Смотреть видео о Кюкюрте',
        note: 'Видео загружается с YouTube только после клика.',
    },
    en: {
        badge: 'Video Guide • Kapıkargın Kükürt',
        title: 'See the Warm Kükürt Sulfur Stream in Person',
        subtitle: 'On-site walkthrough of Kapıkargın Kükürt Kaplıcası showing the flowing turquoise thermal water, walkways, and winter bathing vibe.',
        watch: 'Watch on YouTube',
        play: 'Play Kükürt video',
        note: 'Loads from YouTube only on click.',
    },
    de: {
        badge: 'Video vor Ort • Kapıkargın Kükürt',
        title: 'Der warme Kükürt-Schwefelfluss im Video',
        subtitle: 'Echte Aufnahmen aus der Anlage Kapıkargın Kükürt Kaplıcası: der türkisfarbene Thermalfluss, Holzstege und Winterbade-Atmosphäre.',
        watch: 'Auf YouTube ansehen',
        play: 'Kükürt-Video abspielen',
        note: 'Wird erst beim Klick von YouTube geladen.',
    },
    tr: {
        badge: 'Yerinden Video • Kapıkargın Kükürt',
        title: 'Kapıkargın Kükürt Kaplıcası Yerinden Görüntüler',
        subtitle: 'Turkuaz renkli kükürtlü akan su, ahşap yürüyüş yolları ve özellikle kış aylarındaki keyifli atmosfer.',
        watch: 'YouTube’da Aç',
        play: 'Kükürt videosunu oynat',
        note: 'Video yalnızca tıkladığınızda YouTube üzerinden yüklenir.',
    },
};

const locationNames: Record<string, Record<string, string>> = {
  en: { 'dacha': 'Datça', 'marmaris': 'Marmaris', 'dalyan': 'Dalyan', 'koycegiz': 'Köyceğiz', 'dalaman': 'Dalaman', 'gocek': 'Göcek', 'fethiye': 'Fethiye', 'kas': 'Kaş' },
  ru: { 'dacha': 'Датча', 'marmaris': 'Мармарис', 'dalyan': 'Дальян', 'koycegiz': 'Кёйджегиз', 'dalaman': 'Даламан', 'gocek': 'Гёджек', 'fethiye': 'Фетхие', 'kas': 'Каш' },
  de: { 'dacha': 'Datça', 'marmaris': 'Marmaris', 'dalyan': 'Dalyan', 'koycegiz': 'Köyceğiz', 'dalaman': 'Dalaman', 'gocek': 'Göcek', 'fethiye': 'Fethiye', 'kas': 'Kaş' },
  tr: { 'dacha': 'Datça', 'marmaris': 'Marmaris', 'dalyan': 'Dalyan', 'koycegiz': 'Köyceğiz', 'dalaman': 'Dalaman', 'gocek': 'Göcek', 'fethiye': 'Fethiye', 'kas': 'Kaş' }
};

const SightPage = async ({ params }: SightPageProps) => {
    const { locale, location, sightName } = params;
    const activeLocale = locale || 'en';
    const sightData = await getSightData(location, sightName, activeLocale);

    const locationName = (locationNames[activeLocale] || locationNames['en'])[location] || location;

    const localize = (path: string) => {
        if (!path || path === '#' || path.startsWith('http') || path.startsWith('tel:')) return path;
        const cleanPath = path.startsWith('/') ? path : `/${path}`;
        return `/${activeLocale}${cleanPath}`;
    };

    if (!sightData) {
        notFound();
    }

    const baseUi = uiTextsByLocale[activeLocale] || uiTextsByLocale['en'];
    const override = sightFactsOverrides[sightName]?.[activeLocale] || sightFactsOverrides[sightName]?.['en'];
    const ui = override ? { ...baseUi, ...override } : baseUi;
    const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        override?.mapsQuery || `${sightData.title} ${locationName}`
    )}`;
    const kVideo = kukurtVideoCopy[activeLocale] || kukurtVideoCopy['en'];

    return (
        <div className="flex flex-col min-h-screen bg-slate-50">
            <Header locale={activeLocale} />
            <main className="flex-grow portal-container py-8 md:py-10 pb-20">
                {/* Breadcrumbs */}
                <nav className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 mb-8 bg-white px-4 py-2.5 rounded-full w-fit shadow-sm border border-slate-200/70">
                    <Link href={localize('/')} className="flex items-center gap-1.5 hover:text-cyan-600 transition-colors">
                        <FaHome size={12} className="text-cyan-600" />
                        <span>{ui.home}</span>
                    </Link>
                    <FaChevronRight size={9} className="text-slate-300" />
                    <Link href={localize(`/${location}`)} className="flex items-center gap-1.5 hover:text-cyan-600 transition-colors">
                        <FaCity size={12} className="text-cyan-600" />
                        <span>{locationName}</span>
                    </Link>
                    <FaChevronRight size={9} className="text-slate-300" />
                    <Link href={localize(`/${location}/sights`)} className="flex items-center gap-1.5 hover:text-cyan-600 transition-colors">
                        <FaHistory size={12} className="text-cyan-600" />
                        <span>{ui.sights}</span>
                    </Link>
                    <FaChevronRight size={9} className="text-slate-300" />
                    <span className="text-slate-900 font-bold truncate max-w-[220px]">{sightData.title}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Main Content Article */}
                    <article className="lg:col-span-8 bg-white rounded-2xl p-6 sm:p-8 md:p-12 shadow-sm border border-slate-200/70">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
                            {sightData.title}
                        </h1>

                        {/* Image Gallery */}
                        {sightData.images.length > 0 && (
                            <div className="mb-8">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {sightData.images.map((image, index) => (
                                        <div key={index} className={`relative overflow-hidden rounded-2xl shadow-sm border border-slate-200/70 ${index === 0 ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'}`}>
                                            <Image
                                                src={image}
                                                alt={`${sightData.sightName} - photo ${index + 1}`}
                                                fill
                                                className="object-cover hover:scale-105 transition-transform duration-500"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Description */}
                        <div className="markdown-body max-w-none">
                            <div dangerouslySetInnerHTML={{ __html: sightData.description }} />
                        </div>

                        {location === 'dalaman' && sightName === 'kukurt' && (
                            <div className="mt-10">
                                <InlineYoutubeFacade
                                    youtubeId="1KjdJGlV_4M"
                                    title={kVideo.title}
                                    subtitle={kVideo.subtitle}
                                    channelName="Gezginle Keşfet"
                                    channelUrl="https://www.youtube.com/watch?v=1KjdJGlV_4M"
                                    badgeLabel={kVideo.badge}
                                    watchOnYoutubeLabel={kVideo.watch}
                                    playLabel={kVideo.play}
                                    streamNote={kVideo.note}
                                />
                            </div>
                        )}

                        {/* Navigation link back */}
                        <div className="mt-12 pt-8 border-t border-slate-100 flex items-center justify-between">
                            <Link
                                href={localize(`/${location}/sights`)}
                                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 hover:text-cyan-600 transition-colors"
                            >
                                {activeLocale === 'ru' ? `← Все достопримечательности ${locationName}` : `← ${ui.sights} of ${locationName}`}
                            </Link>
                        </div>
                    </article>

                    {/* Aside Quick Facts */}
                    <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/70 space-y-5">
                            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3">
                                {ui.quick_facts}
                            </h3>
                            <div className="space-y-3 text-xs text-slate-700">
                                <div className="flex justify-between py-1.5 border-b border-slate-100">
                                    <span className="text-slate-500 font-semibold flex items-center gap-1.5">
                                        <FaCalendarAlt className="text-cyan-600" /> {ui.era_label}
                                    </span>
                                    <span className="text-slate-900 font-bold text-right">{ui.era_val}</span>
                                </div>
                                <div className="flex justify-between py-1.5 border-b border-slate-100">
                                    <span className="text-slate-500 font-semibold flex items-center gap-1.5">
                                        <FaLandmark className="text-cyan-600" /> {ui.type_label}
                                    </span>
                                    <span className="text-slate-900 font-bold text-right">{ui.type_val}</span>
                                </div>
                                <div className="flex justify-between py-1.5">
                                    <span className="text-slate-500 font-semibold flex items-center gap-1.5">
                                        <FaTicketAlt className="text-cyan-600" /> {ui.adm_label}
                                    </span>
                                    <span className="text-slate-900 font-bold text-right">{ui.adm_val}</span>
                                </div>
                            </div>
                            <a
                                href={mapsHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full text-center block bg-cyan-600 text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-cyan-700 transition-all shadow-sm"
                            >
                                {ui.gmaps}
                            </a>
                        </div>

                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/70">
                            <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider border-b border-slate-100 pb-3">
                                {ui.surr}
                            </h3>
                            <p className="text-xs text-slate-600 leading-relaxed mb-4">
                                {ui.surr_desc}
                            </p>
                            <Link href={localize(`/${location}`)} className="block w-full py-3 bg-slate-900 text-white text-xs font-bold uppercase tracking-wider rounded-xl text-center hover:bg-cyan-600 transition-all">
                                {`${ui.explore} ${locationName}`}
                            </Link>
                        </div>
                    </aside>
                </div>
            </main>
            <Footer locale={activeLocale} />
        </div>
    );
};

export async function generateStaticParams() {
    const locationsDirectory = path.join(process.cwd(), 'content', 'locations');
    const paths = [];
    const locales = ['en', 'ru', 'de', 'tr'];

    try {
        const locations = fs.readdirSync(locationsDirectory).filter(item =>
            fs.statSync(path.join(locationsDirectory, item)).isDirectory()
        );

        for (const location of locations) {
            const locationDirectory = path.join(locationsDirectory, location);
            const possibleSightDirs = ['ruine', 'ruines', 'todo'];

            for (const sightDir of possibleSightDirs) {
                const sightPath = path.join(locationDirectory, sightDir);
                if (fs.existsSync(sightPath) && fs.statSync(sightPath).isDirectory()) {
                    const sightItems = fs.readdirSync(sightPath);

                    const sightDirectories = sightItems.filter(item => {
                        const itemPath = path.join(sightPath, item);
                        return fs.statSync(itemPath).isDirectory();
                    });

                    for (const sightName of sightDirectories) {
                        for (const locale of locales) {
                            paths.push({
                                locale: locale,
                                location: location,
                                sightName: sightName
                            });
                        }
                    }
                }
            }
        }
    } catch (error) {
        console.log('Could not generate static params for sights:', error);
    }

    return paths;
}

export async function generateMetadata({ params }: SightPageProps): Promise<Metadata> {
    const { locale, location, sightName } = params;
    const activeLocale = locale || 'en';
    const sightData = await getSightData(location, sightName, activeLocale);

    if (!sightData) {
        return buildPageMetadata({
            locale: activeLocale,
            pathname: `/${location}/sight/${sightName}`,
            title: activeLocale === 'ru' ? 'Достопримечательность не найдена' : 'Sight Not Found',
            noIndex: true,
        });
    }

    const cleanDescription = sightData.description
        .replace(/<[^>]*>/g, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 158);

    const locationName = (locationNames[activeLocale] || locationNames['en'])[location] || location;

    return buildPageMetadata({
        locale: activeLocale,
        pathname: `/${location}/sight/${sightName}`,
        title: `${sightData.title} | ${locationName}`,
        description: cleanDescription,
        image: sightData.images.length > 0 ? sightData.images[0] : '/hero-bg.jpg',
    });
}

export default SightPage;
