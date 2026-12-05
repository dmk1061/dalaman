import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaRoute,
  FaCalendarAlt,
  FaCompass,
  FaChevronRight,
  FaMapMarkedAlt,
  FaSun,
  FaShip,
  FaFish,
  FaPaperPlane,
  FaWind,
  FaHotTub,
  FaShoppingBag,
  FaUtensils,
  FaChild,
  FaCocktail,
  FaLandmark,
  FaTree,
  FaWater,
  FaAnchor,
} from 'react-icons/fa';
import { getDictionary, Locale } from '@/lib/dictionary';

type SidebarProps = {
  locale?: string;
};

const Sidebar = async ({ locale = 'ru' }: SidebarProps) => {
  const dict = await getDictionary(locale as Locale);

  const localize = (path: string) => {
    if (!path || path === '#' || path.startsWith('http') || path.startsWith('tel:')) return path;
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `/${locale}${cleanPath}`;
  };

  const readyRoutesList = [
    {
      icon: <FaCalendarAlt className="text-cyan-600" size={12} />,
      label:
        locale === 'ru'
          ? '4 сценария уикендов на 48 часов'
          : locale === 'de'
          ? '48-Stunden-Wochenendpläne (4 Routen)'
          : locale === 'tr'
          ? '48 Saatlik 4 Hafta Sonu Rotası'
          : '4 Turnkey 48-Hour Weekend Plans',
      href: '/routes/weekends',
    },
    {
      icon: <FaCompass className="text-emerald-600" size={12} />,
      label:
        locale === 'ru'
          ? 'Атлас Ликийской и Карийской троп'
          : locale === 'de'
          ? 'Wanderatlas: Lykischer & Karischer Weg'
          : locale === 'tr'
          ? 'Likya ve Karya Yolu Trekking Atlası'
          : 'Lycian & Carian Way Trail Atlas',
      href: '/routes/trekking',
    },
    {
      icon: <FaRoute className="text-amber-600" size={12} />,
      label:
        locale === 'ru'
          ? 'Автомаршруты на 1–7 дней из Даламана'
          : locale === 'de'
          ? 'Roadtrips für 1–7 Tage ab Dalaman'
          : locale === 'tr'
          ? 'Dalaman Çıkışlı 1–7 Günlük Araç Rotaları'
          : '1–7 Day Road Trips from Dalaman',
      href: '/routes',
    },
  ];

  const guideNavigatorLinks = [
    {
      title:
        locale === 'ru'
          ? 'Все курорты: куда поехать?'
          : locale === 'de'
          ? 'Alle Orte: Wohin reisen?'
          : locale === 'tr'
          ? 'Tüm Bölgeler: Nereye Gitmeli?'
          : 'All Resorts: Where to Go?',
      href: '/city-guide',
      icon: <FaMapMarkedAlt className="text-cyan-600" />,
    },
    {
      title:
        locale === 'ru'
          ? 'Интерактивный атлас троп'
          : locale === 'de'
          ? 'Interaktiver Wanderatlas'
          : locale === 'tr'
          ? 'İnteraktif Rota Atlası'
          : 'Interactive Trekking Atlas',
      href: '/routes/trekking',
      icon: <FaCompass className="text-emerald-600" />,
    },
    {
      title:
        locale === 'ru'
          ? 'Уикенды на 48 часов (4 плана)'
          : locale === 'de'
          ? '48-Stunden-Wochenenden'
          : locale === 'tr'
          ? '48 Saatlik Hafta Sonu'
          : '48-Hour Weekend Guides',
      href: '/routes/weekends',
      icon: <span>🍷</span>,
    },
    {
      title:
        locale === 'ru'
          ? 'Лучшие бухты и пляжи'
          : locale === 'de'
          ? 'Geheime Buchten & Strände'
          : locale === 'tr'
          ? 'En İyi Koylar ve Plajlar'
          : 'Best Bays & Beaches',
      href: '/beaches',
      icon: <FaSun className="text-amber-500" />,
    },
    {
      title:
        locale === 'ru'
          ? 'Яхтинг и морские прогулки'
          : locale === 'de'
          ? 'Yachting & Bootsfahrten'
          : locale === 'tr'
          ? 'Yatçılık ve Mavi Yolculuk'
          : 'Yachting & Boating',
      href: '/yachting',
      icon: <FaShip className="text-sky-700" />,
    },
    {
      title:
        locale === 'ru'
          ? 'Дайвинг и рыбалка'
          : locale === 'de'
          ? 'Tauchen & Angeln'
          : locale === 'tr'
          ? 'Dalış ve Balıkçılık'
          : 'Diving & Fishing',
      href: '/diving-fishing',
      icon: <FaFish className="text-cyan-600" />,
    },
    {
      title:
        locale === 'ru'
          ? 'Параглайдинг (Бабадаг)'
          : locale === 'de'
          ? 'Paragliding (Babadağ)'
          : locale === 'tr'
          ? 'Yamaç Paraşütü (Babadağ)'
          : 'Paragliding (Babadağ)',
      href: '/paragliding',
      icon: <FaPaperPlane className="text-sky-600" />,
    },
    {
      title:
        locale === 'ru'
          ? 'Кайт и виндсёрфинг'
          : locale === 'de'
          ? 'Kite & Windsurfen'
          : locale === 'tr'
          ? 'Kite & Rüzgar Sörfü'
          : 'Kite & Windsurfing',
      href: '/kitesurfing',
      icon: <FaWind className="text-cyan-600" />,
    },
    {
      title:
        locale === 'ru'
          ? 'Термы, хаммамы и СПА'
          : locale === 'de'
          ? 'Thermen & Hamams'
          : locale === 'tr'
          ? 'Kaplıcalar ve Hamam'
          : 'Hot Springs & Hammams',
      href: '/thermal-spa',
      icon: <FaHotTub className="text-orange-600" />,
    },
    {
      title:
        locale === 'ru'
          ? 'Рынки, базары и ремёсла'
          : locale === 'de'
          ? 'Märkte & Handwerk'
          : locale === 'tr'
          ? 'Pazarlar ve El Sanatları'
          : 'Markets & Crafts',
      href: '/markets-crafts',
      icon: <FaShoppingBag className="text-amber-600" />,
    },
    {
      title:
        locale === 'ru'
          ? 'Гастрономия и кухня'
          : locale === 'de'
          ? 'Gastronomie & Küche'
          : locale === 'tr'
          ? 'Gastronomi ve Mutfak'
          : 'Gastronomy & Cuisine',
      href: '/gastronomy',
      icon: <FaUtensils className="text-rose-500" />,
    },
    {
      title:
        locale === 'ru'
          ? 'Семейный отдых с детьми'
          : locale === 'de'
          ? 'Familienurlaub mit Kindern'
          : locale === 'tr'
          ? 'Çocuklarla Aile Tatili'
          : 'Family Vacation with Kids',
      href: '/family',
      icon: <FaChild className="text-blue-500" />,
    },
    {
      title:
        locale === 'ru'
          ? 'Вечерняя жизнь и фестивали'
          : locale === 'de'
          ? 'Nachtleben & Festivals'
          : locale === 'tr'
          ? 'Gece Hayatı ve Festivaller'
          : 'Nightlife & Festivals',
      href: '/nightlife',
      icon: <FaCocktail className="text-rose-500" />,
    },
    {
      title:
        locale === 'ru'
          ? 'Античные города Карии и Ликии'
          : locale === 'de'
          ? 'Antike Städte (Karien & Lykien)'
          : locale === 'tr'
          ? 'Antik Kentler (Karya ve Likya)'
          : 'Ancient Cities of Caria & Lycia',
      href: '/ancient-cities',
      icon: <FaLandmark className="text-indigo-600" />,
    },
    {
      title:
        locale === 'ru'
          ? 'Природа, парки и заповедники'
          : locale === 'de'
          ? 'Natur & Nationalparks'
          : locale === 'tr'
          ? 'Doğa ve Millî Parklar'
          : 'Nature & National Parks',
      href: '/nature-parks',
      icon: <FaTree className="text-emerald-600" />,
    },
    {
      title:
        locale === 'ru'
          ? 'Каньоны, реки и озёра'
          : locale === 'de'
          ? 'Schluchten, Flüsse & Seen'
          : locale === 'tr'
          ? 'Kanyonlar, Nehirler ve Göller'
          : 'Canyons, Rivers & Lakes',
      href: '/canyons-rivers',
      icon: <FaWater className="text-sky-600" />,
    },
    {
      title:
        locale === 'ru'
          ? 'Острова, бухты и заливы'
          : locale === 'de'
          ? 'Inseln, Buchten & Golf'
          : locale === 'tr'
          ? 'Adalar, Koylar ve Körfezler'
          : 'Islands, Bays & Coves',
      href: '/islands-bays',
      icon: <FaAnchor className="text-cyan-600" />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Ready Routes Block (Light theme, visually symmetrical with LeftSidebar top card) */}
      <div className="group bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-200/70">
        <div className="bg-cyan-600 text-white px-5 py-3.5">
          <h3 className="font-bold text-xs uppercase tracking-wider">{dict.sidebar.routes}</h3>
        </div>
        <div className="relative h-40 overflow-hidden">
          <Image
            src="/api/images/locations/fethiye/beach/kelebekler/kelebekler.jpg"
            alt={dict.sidebar.routes}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/35 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4">
            <p className="text-white text-xs sm:text-sm font-bold leading-snug">
              {dict.sidebar.scenarios_subtitle}
            </p>
          </div>
        </div>
        <div className="p-4 bg-white space-y-2.5">
          {readyRoutesList.map((r) => (
            <Link
              key={r.href}
              href={localize(r.href)}
              className="group/item flex items-center justify-between px-3 py-2.5 rounded-xl bg-slate-50 hover:bg-cyan-50/80 border border-slate-200/60 hover:border-cyan-200 text-xs font-bold text-slate-700 hover:text-cyan-700 transition-colors"
            >
              <span className="flex items-center gap-2 truncate pr-2">
                {r.icon}
                <span className="truncate">{r.label}</span>
              </span>
              <FaChevronRight size={9} className="text-slate-400 group-hover/item:text-cyan-600 flex-shrink-0 transition-colors" />
            </Link>
          ))}
          <Link
            href={localize('/routes')}
            className="w-full text-center block bg-cyan-600 text-white py-2.5 rounded-xl hover:bg-cyan-700 font-bold text-xs uppercase tracking-wider transition-all shadow-sm mt-2"
          >
            {dict.sidebar.view_all}
          </Link>
        </div>
      </div>

      {/* 2. Guide Navigator (All 17 thematic hubs — fixed missing titles on Canyons & Islands) */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-200/70">
        <div className="bg-cyan-600 text-white px-5 py-3.5">
          <h3 className="font-bold text-xs uppercase tracking-wider">
            {locale === 'ru'
              ? 'Навигатор путеводителя'
              : locale === 'de'
              ? 'Guide-Navigator'
              : locale === 'tr'
              ? 'Rehber Gezgini'
              : 'Guide Navigator'}
          </h3>
        </div>
        <div className="p-5">
          <ul className="space-y-3">
            {guideNavigatorLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={localize(link.href)}
                  className="flex items-center space-x-3 group text-slate-700 hover:text-cyan-600 transition-colors"
                >
                  <span className="w-7 h-7 flex items-center justify-center bg-slate-100 rounded-lg text-sm flex-shrink-0 group-hover:bg-cyan-50 transition-colors">
                    {link.icon}
                  </span>
                  <span className="font-medium text-sm leading-snug group-hover:text-cyan-600 transition-colors">
                    {link.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
