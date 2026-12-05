import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  FaPlane,
  FaBus,
  FaTaxi,
  FaCarSide,
  FaKey,
  FaMoneyBillWave,
  FaWifi,
  FaCalculator,
  FaSun,
  FaShieldAlt,
  FaFire,
  FaHotel,
  FaShip,
  FaChevronRight,
  FaExternalLinkAlt,
  FaComments,
} from 'react-icons/fa';
import { getDictionary, Locale } from '@/lib/dictionary';
import {
  AFFILIATE_LINK_REL,
  getAiraloTurkeyUrl,
  getTravelInsuranceUrl,
} from '@/lib/affiliates';

type LeftSidebarProps = {
  locale?: string;
};

const LeftSidebar = async ({ locale = 'ru' }: LeftSidebarProps) => {
  const dict = await getDictionary(locale as Locale);

  const localize = (path: string) => {
    if (!path || path === '#' || path.startsWith('http') || path.startsWith('tel:')) return path;
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `/${locale}${cleanPath}`;
  };

  const gatewayTitle =
    locale === 'ru'
      ? 'Ворота региона: Даламан'
      : locale === 'de'
      ? 'Tor zur Region: Dalaman'
      : locale === 'tr'
      ? 'Bölgenin Kapısı: Dalaman'
      : 'Gateway to the Coast: Dalaman';

  const gatewayPlace =
    locale === 'ru'
      ? 'Пляж Каяджик, термы Кюкюрт и город'
      : locale === 'de'
      ? 'Kayacık-Strand, Kükürt-Thermen & Stadt'
      : locale === 'tr'
      ? 'Kayacık Plajı, Kükürt Kaplıcası ve Şehir'
      : 'Kayacık Beach, Kükürt Springs & Town';

  // SOURCE [05.12.2026]: Расстояние от аэропорта DLM до терм Кюкюрт (~5 км), центра города (~6 км) и пляжа Каяджик (~10 км) — Dalaman Belediyesi (URL: https://www.dalaman.bel.tr) и Dalaman Havalimanı (URL: https://www.dalaman-airport.com); городской девиз #İyikiDalamanVar — официальная стела Dalaman Belediyesi.
  const gatewaySub =
    locale === 'ru'
      ? '5–15 мин от DLM • #İyikiDalamanVar'
      : locale === 'de'
      ? '5–15 Min. ab DLM • #İyikiDalamanVar'
      : locale === 'tr'
      ? 'DLM’ye 5–15 dk • #İyikiDalamanVar'
      : '5–15 min from DLM • #İyikiDalamanVar';

  const gatewayBtn =
    locale === 'ru'
      ? 'Открыть гид по Даламану'
      : locale === 'de'
      ? 'Dalaman-Guide öffnen'
      : locale === 'tr'
      ? 'Dalaman Rehberini Aç'
      : 'Explore Dalaman Guide';

  const transportLinks = [
    { title: dict.left_sidebar.airport_dalaman, href: '/articles/airport-dalaman', icon: <FaPlane /> },
    {
      title:
        locale === 'ru'
          ? 'Шаттлы Havaş и Muttaş'
          : locale === 'de'
          ? 'Havaş & Muttaş Flughafenbusse'
          : locale === 'tr'
          ? 'Havaş ve Muttaş Servisleri'
          : 'Havaş & Muttaş Airport Shuttles',
      href: '/articles/transport',
      icon: <FaBus />,
    },
    { title: dict.left_sidebar.city_transport, href: '/articles/transport', icon: <FaTaxi /> },
    { title: dict.left_sidebar.transfer, href: '/services/transfers', icon: <FaCarSide /> },
    {
      title:
        locale === 'ru'
          ? 'Аренда авто без депозита'
          : locale === 'de'
          ? 'Mietwagen ohne Kaution'
          : locale === 'tr'
          ? 'Depozitosuz Araç Kiralama'
          : 'Car Rental (No Deposit)',
      href: '/services/car-rental',
      icon: <FaKey />,
    },
  ];

  const cheatSheetTitle =
    locale === 'ru'
      ? 'Шпаргалка туриста'
      : locale === 'de'
      ? 'Reise-Spickzettel'
      : locale === 'tr'
      ? 'Gezgin Rehberi'
      : 'Traveler Cheat Sheet';

  const cheatSheetItems = [
    {
      icon: <FaMoneyBillWave className="text-emerald-600" size={14} />,
      bg: 'bg-emerald-50',
      title:
        locale === 'ru'
          ? 'Деньги, лиры и банковские карты'
          : locale === 'de'
          ? 'Währung, Lira & Bankkarten'
          : locale === 'tr'
          ? 'Döviz, Nakit ve Kart Kullanımı'
          : 'Currency, Turkish Lira & Cards',
      subtitle:
        locale === 'ru'
          ? 'Где менять валюту и как платить без комиссий'
          : locale === 'de'
          ? 'Geldwechsel & Kartenzahlung ohne Gebühren'
          : locale === 'tr'
          ? 'Döviz bozdurma ve komisyonsuz ödeme rehberi'
          : 'Where to exchange money & avoid ATM traps',
      href: '/articles/currency-exchange-and-payments',
    },
    {
      icon: <FaWifi className="text-sky-600" size={14} />,
      bg: 'bg-sky-50',
      title:
        locale === 'ru'
          ? 'Связь, интернет и правила eSIM'
          : locale === 'de'
          ? 'Mobilfunk, Internet & eSIM-Regeln'
          : locale === 'tr'
          ? 'İnternet, SIM Kart ve eSIM'
          : 'Internet, SIM Cards & eSIM Rules',
      subtitle:
        locale === 'ru'
          ? 'Как обойти блокировку BTK и выбрать тариф'
          : locale === 'de'
          ? 'BTK-Regeln beachten & vor Ankunft eSIM einrichten'
          : locale === 'tr'
          ? 'BTK kuralları, eSIM ve turist paketleri'
          : 'How to set up eSIM before arrival in Turkey',
      href: '/articles/mobile-connection-and-internet-sim-cards',
    },
    {
      icon: <FaCalculator className="text-amber-600" size={14} />,
      bg: 'bg-amber-50',
      title:
        locale === 'ru'
          ? 'Бюджет поездки и цены 2026'
          : locale === 'de'
          ? 'Reisebudget & Preise 2026'
          : locale === 'tr'
          ? 'Tatil Bütçesi ve Fiyatlar 2026'
          : 'Trip Budget & Real Prices 2026',
      subtitle:
        locale === 'ru'
          ? 'Ориентиры цен на кафе, жильё и транспорт'
          : locale === 'de'
          ? 'Aktuelle Preisrichtwerte für Essen, Hotels & Bus'
          : locale === 'tr'
          ? 'Yeme-içme, konaklama ve ulaşım maliyetleri'
          : 'Realistic daily costs for dining, stays & transport',
      href: '/articles/travel-budget-and-money-saving-tips',
    },
    {
      icon: <FaSun className="text-orange-500" size={14} />,
      bg: 'bg-orange-50',
      title:
        locale === 'ru'
          ? 'Климат, сезоны и температура моря'
          : locale === 'de'
          ? 'Klima, Reisezeit & Wassertemperatur'
          : locale === 'tr'
          ? 'İklim, Sezonlar ve Deniz Suyu'
          : 'Climate, Seasons & Sea Temps',
      subtitle:
        locale === 'ru'
          ? 'Календарь погоды с апреля по ноябрь'
          : locale === 'de'
          ? 'Wetter- und Badekalender von April bis November'
          : locale === 'tr'
          ? 'Nisan-Kasım arası hava ve deniz suyu takvimi'
          : 'Month-by-month weather & swimming guide',
      href: '/articles/climate-and-seasons',
    },
    {
      icon: <FaShieldAlt className="text-cyan-600" size={14} />,
      bg: 'bg-cyan-50',
      title:
        locale === 'ru'
          ? 'Безопасность, дороги, дроны и медицина'
          : locale === 'de'
          ? 'Sicherheit, Drohnen, Straßen & Medizin'
          : locale === 'tr'
          ? 'Güvenlik, Drone, Yollar ve Sağlık'
          : 'Safety, Drones, Roads & Medical',
      subtitle:
        locale === 'ru'
          ? 'Страховка, ПДД, правила FPV-дронов SHGM и аптеки'
          : locale === 'de'
          ? 'Notruf, FPV-Drohnenregeln (SHGM), Verkehr & Tipps'
          : locale === 'tr'
          ? 'SHGM FPV drone kuralları, trafik ve sigorta'
          : 'Insurance, FPV drone SHGM laws, driving & clinics',
      href: '/articles/useful-tips',
    },
    {
      icon: <FaComments className="text-indigo-600" size={14} />,
      bg: 'bg-indigo-50',
      title:
        locale === 'ru'
          ? 'Турецкий разговорник'
          : locale === 'de'
          ? 'Türkisch-Sprachführer'
          : locale === 'tr'
          ? 'Günlük Türkçe İfadeler'
          : 'Turkish Phrasebook',
      subtitle:
        locale === 'ru'
          ? 'Merhaba, спасибо, счёт, рынок и долмуш'
          : locale === 'de'
          ? 'Merhaba, Danke, Café, Basar & Dolmuş'
          : locale === 'tr'
          ? 'Misafirler için temel selamlaşma ve nezaket'
          : 'Merhaba, thank you, cafés, markets & dolmuş',
      href: '/articles/turkish-phrasebook',
    },
  ];

  const tripServices = [
    {
      href: localize('/services/hot-deals'),
      external: false,
      icon: <FaFire className="text-orange-500" size={13} />,
      label:
        locale === 'ru'
          ? 'Горящее: билеты и туры'
          : locale === 'de'
          ? 'Last-Minute & Deals'
          : locale === 'tr'
          ? 'Fırsatlar ve Ucuz Biletler'
          : 'Hot Deals: Flights & Tours',
    },
    {
      href: localize('/services/hotels'),
      external: false,
      icon: <FaHotel className="text-cyan-600" size={13} />,
      label:
        locale === 'ru'
          ? 'Отели, апартаменты и виллы'
          : locale === 'de'
          ? 'Hotels, Apartments & Villen'
          : locale === 'tr'
          ? 'Oteller, Apartlar ve Villalar'
          : 'Hotels, Apartments & Villas',
    },
    {
      href: localize('/services/yacht-rental'),
      external: false,
      icon: <FaShip className="text-sky-600" size={13} />,
      label:
        locale === 'ru'
          ? 'Аренда яхт и гулет'
          : locale === 'de'
          ? 'Yacht- & Gulet-Charter'
          : locale === 'tr'
          ? 'Yat ve Gulet Kiralama'
          : 'Yacht & Gulet Charter',
    },
    {
      href: getAiraloTurkeyUrl({ subId: `sidebar_${locale}` }),
      external: true,
      icon: <FaWifi className="text-sky-600" size={13} />,
      label:
        locale === 'ru'
          ? 'Туристическая eSIM (Airalo)'
          : locale === 'de'
          ? 'Türkei-eSIM (Airalo)'
          : locale === 'tr'
          ? 'Türkiye eSIM (Airalo)'
          : 'Turkey eSIM (Airalo)',
    },
    {
      href: getTravelInsuranceUrl({ locale, subId: `sidebar_${locale}` }),
      external: true,
      icon: <FaShieldAlt className="text-rose-600" size={13} />,
      label:
        locale === 'ru'
          ? 'Страховка в Турцию'
          : locale === 'de'
          ? 'Auslands-Reiseschutz'
          : locale === 'tr'
          ? 'Seyahat Sağlık Sigortası'
          : 'Travel Insurance',
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Arrival Point: Dalaman Gateway Spotlight */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-200/70">
        <div className="bg-cyan-600 text-white px-5 py-3.5">
          <h3 className="font-bold text-xs uppercase tracking-wider">{gatewayTitle}</h3>
        </div>
        <div className="p-5">
          <Link href={localize('/dalaman')} className="block relative h-40 mb-4 group/ad overflow-hidden rounded-xl">
            <Image
              src="/api/images/locations/dalaman/todo/kukurt/kukurt3.jpg"
              fill
              alt="Dalaman — Kapıkargın Kükürt Thermal River"
              className="object-cover group-hover/ad:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/30 to-transparent flex flex-col justify-end p-3.5">
              <p className="text-white text-xs font-bold leading-snug mb-0.5">{gatewayPlace}</p>
              <p className="text-cyan-200 text-[11px] font-medium">{gatewaySub}</p>
            </div>
          </Link>
          <Link
            href={localize('/dalaman')}
            className="w-full block text-center bg-cyan-600 text-white font-bold text-xs uppercase tracking-wider py-2.5 rounded-xl hover:bg-cyan-700 transition-all shadow-sm"
          >
            {gatewayBtn}
          </Link>
        </div>
      </div>

      {/* 2. Transport & Airport Logistics */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-200/70">
        <div className="bg-cyan-600 text-white px-5 py-3.5">
          <h3 className="font-bold text-xs uppercase tracking-wider">{dict.left_sidebar.transport}</h3>
        </div>
        <div className="p-5">
          <ul className="space-y-3">
            {transportLinks.map((link) => (
              <li key={link.title}>
                <Link
                  href={localize(link.href)}
                  className="flex items-center space-x-3 text-slate-700 hover:text-cyan-600 transition-colors font-medium text-sm group"
                >
                  <span className="w-7 h-7 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center flex-shrink-0 group-hover:bg-cyan-600 group-hover:text-white transition-colors text-xs">
                    {link.icon}
                  </span>
                  <span className="leading-snug">{link.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 3. Traveler Cheat Sheet */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-200/70">
        <div className="bg-cyan-600 text-white px-5 py-3.5">
          <h3 className="font-bold text-xs uppercase tracking-wider">{cheatSheetTitle}</h3>
        </div>
        <div className="p-4 space-y-2.5">
          {cheatSheetItems.map((item) => (
            <Link
              key={item.href}
              href={localize(item.href)}
              className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors group"
            >
              <span
                className={`w-8 h-8 rounded-xl ${item.bg} flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-105 transition-transform`}
              >
                {item.icon}
              </span>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs sm:text-[13px] font-bold text-slate-800 leading-snug group-hover:text-cyan-700 transition-colors">
                  {item.title}
                </h4>
                <p className="text-[11px] text-slate-500 leading-tight mt-0.5">{item.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* 4. Useful Trip Services (Light theme matching entire portal) */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-200/70">
        <div className="bg-cyan-600 text-white px-5 py-3.5">
          <h3 className="font-bold text-xs uppercase tracking-wider">
            {locale === 'ru'
              ? 'Полезные сервисы поездки'
              : locale === 'de'
              ? 'Nützliche Reise-Services'
              : locale === 'tr'
              ? 'Faydalı Seyahat Hizmetleri'
              : 'Useful Trip Services'}
          </h3>
        </div>
        <div className="p-3.5 space-y-1.5">
          {tripServices.map((svc) =>
            svc.external ? (
              <a
                key={svc.label}
                href={svc.href}
                target="_blank"
                rel={AFFILIATE_LINK_REL}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-cyan-50/70 text-xs font-bold text-slate-700 hover:text-cyan-700 transition-colors"
              >
                <span className="flex items-center gap-2.5 truncate pr-2">
                  {svc.icon}
                  <span className="truncate">{svc.label}</span>
                </span>
                <FaExternalLinkAlt size={9} className="text-slate-400 flex-shrink-0" />
              </a>
            ) : (
              <Link
                key={svc.label}
                href={svc.href}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-cyan-50/70 text-xs font-bold text-slate-700 hover:text-cyan-700 transition-colors"
              >
                <span className="flex items-center gap-2.5 truncate pr-2">
                  {svc.icon}
                  <span className="truncate">{svc.label}</span>
                </span>
                <FaChevronRight size={9} className="text-slate-400 flex-shrink-0" />
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default LeftSidebar;
