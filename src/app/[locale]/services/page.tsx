import React from 'react';
import type { Metadata } from 'next';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import Link from 'next/link';
import { FaCar, FaAnchor, FaMapMarkedAlt, FaHome, FaShuttleVan, FaFish, FaChevronRight, FaPlane, FaHotel } from 'react-icons/fa';
import { buildPageMetadata } from '@/lib/seo';

const servicesConfig = [
    {
        key: "flights",
        href: "/services/flights",
        icon: <FaPlane size={28} />,
        color: "bg-sky-600"
    },
    {
        key: "transfers",
        href: "/services/transfers",
        icon: <FaShuttleVan size={28} />,
        color: "bg-blue-500"
    },
    {
        key: "car_rental",
        href: "/services/car-rental",
        icon: <FaCar size={28} />,
        color: "bg-cyan-500"
    },
    {
        key: "yacht_rental",
        href: "/services/yacht-rental",
        icon: <FaAnchor size={28} />,
        color: "bg-emerald-500"
    },
    {
        key: "excursions",
        href: "/services/excursions-tours",
        icon: <FaMapMarkedAlt size={28} />,
        color: "bg-amber-500"
    },
    {
        key: "tuna_fishing",
        href: "/services/tuna-fishing",
        icon: <FaFish size={28} />,
        color: "bg-indigo-500"
    },
    {
        key: "hotels",
        href: "/services/hotels",
        icon: <FaHotel size={28} />,
        color: "bg-rose-500"
    },
    {
        key: "real_estate",
        href: "/services/real-estate",
        icon: <FaHome size={28} />,
        color: "bg-teal-500"
    }
];

const translations: Record<string, {
    badge: string;
    title: string;
    subtitle: string;
    moreDetails: string;
    items: Record<string, { title: string; description: string }>;
}> = {
    en: {
        badge: "OUR SERVICES",
        title: "Coast Services",
        subtitle: "Everything you need for your comfortable holiday and stay on the Lycian coast: from organizing transfers to renting villas and yachts.",
        moreDetails: "More Details",
        items: {
            flights: {
                title: "Flights & Charters (DLM)",
                description: "Summer direct charters vs. year-round Istanbul hops, DLM vs. AYT/BJV comparison, Aviasales & delay compensation."
            },
            transfers: {
                title: "Transfers & Taxi (DLM)",
                description: "Pre-book Kiwitaxi & GetTransfer, Vito VIP minivans, 2026 DLM taxi rates & TÜRSAB D2 checklist."
            },
            car_rental: {
                title: "Car & Scooter Rental (DLM)",
                description: "No-deposit Localrent cars, DiscoverCars terminal desks, Yolcu360 fleets, BikesBooking scooters & HGS tolls."
            },
            yacht_rental: {
                title: "Yacht Rental",
                description: "Rental of traditional Turkish gulets, sailing and motor yachts for an unforgettable holiday in the bays of Göcek and Fethiye."
            },
            excursions: {
                title: "Excursions & Private Guides",
                description: "Private local guides (ToursByLocals, Tripster) and outdoor tours (GetYourGuide, Viator, Sputnik8): Babadağ, Dalyan & Kekova."
            },
            tuna_fishing: {
                title: "Deep-Sea Tuna Fishing & Diving",
                description: "Wild bluefin tuna charters near İzmir marine farms plus Kaş & Fethiye scuba diving services (partner showcase)."
            },
            hotels: {
                title: "Hotels & Pool Villas",
                description: "Geo-Smart 2026 stays: Otelz.com & Trip.com (no VPN in Turkey), Ostrovok & Booking across 6 coastal bases."
            },
            real_estate: {
                title: "Real Estate",
                description: "2026 market guide for buying property ($200k TAPU residency, Law 7464) and long-term rentals in Dalaman, Fethiye, Göcek & Kaş."
            }
        }
    },
    ru: {
        badge: "НАШИ СЕРВИСЫ",
        title: "Услуги на побережье",
        subtitle: "Всё необходимое для вашего комфортного отдыха и проживания на Ликийском побережье: от организации трансферов до аренды вилл и яхт.",
        moreDetails: "Подробнее",
        items: {
            flights: {
                title: "Авиабилеты и чартеры (DLM)",
                description: "Летние прямые чартеры и круглогодичные стыковки через Стамбул, сравнение DLM/AYT/BJV и поиск на Aviasales."
            },
            transfers: {
                title: "Трансферы и такси (DLM)",
                description: "Предзаказ Kiwitaxi и GetTransfer, минивэны Vito/Sprinter, тарифы такси DLM 2026 и правила TÜRSAB D2."
            },
            car_rental: {
                title: "Аренда авто и скутеров (DLM)",
                description: "Localrent без залога и кредитки, стойки в терминале на DiscoverCars, Yolcu360, скутеры BikesBooking и тоннель Гёчек."
            },
            yacht_rental: {
                title: "Аренда яхт",
                description: "Аренда традиционных турецких гулет, парусных и моторных яхт для незабываемого отдыха в бухтах Гёджека и Фетхие."
            },
            excursions: {
                title: "Экскурсии и частные гиды",
                description: "Частные гиды (Tripster, ToursByLocals) и групповые туры (Sputnik8, GetYourGuide, Viator): Олюдениз, Дальян, Кекова."
            },
            tuna_fishing: {
                title: "Морская рыбалка на тунца и дайвинг",
                description: "Выходы на тунца в Измире у акваферм и услуги дайвинга в Каше и Фетхие (открытый партнёрский раздел)."
            },
            hotels: {
                title: "Отели и виллы на отпуск",
                description: "Geo-Smart подбор жилья на 6 курортах: без VPN в Турции (Otelz, Trip.com, Островок) и Booking.com до вылета."
            },
            real_estate: {
                title: "Недвижимость",
                description: "Аналитический гид 2026: покупка, калькулятор налогов, порог $200k для ВНЖ, Закон №7464 и долгосрочная аренда."
            }
        }
    },
    de: {
        badge: "UNSERE DIENSTE",
        title: "Dienstleistungen an der Küste",
        subtitle: "Alles, was Sie für einen komfortablen Urlaub und Aufenthalt an der lykischen Küste benötigen: von der Organisation von Transfers bis zur Anmietung von Villen und Yachten.",
        moreDetails: "Details",
        items: {
            flights: {
                title: "Flüge & Charter (DLM)",
                description: "Saisoncharter im Sommer vs. ganzjährige Istanbul-Umstiege, DLM/AYT/BJV-Vergleich und Aviasales-Suche."
            },
            transfers: {
                title: "Transfers & Taxi (DLM)",
                description: "Kiwitaxi & GetTransfer Festpreise, Mercedes Vito Minivans, DLM-Taxitarife 2026 & TÜRSAB D2."
            },
            car_rental: {
                title: "Mietwagen & Roller (DLM)",
                description: "Localrent ohne Kaution, Terminal-Schalter auf DiscoverCars, Yolcu360, BikesBooking Roller & HGS-Maut."
            },
            yacht_rental: {
                title: "Yachtcharter",
                description: "Vermietung von traditionellen türkischen Gulets, Segel- und Motoryachten für einen unvergesslichen Urlaub in den Buchten von Göcek und Fethiye."
            },
            excursions: {
                title: "Ausflüge & Privatguides",
                description: "Lizenzierte Privatguides (ToursByLocals, Tripster) & Touren (GetYourGuide, Viator): Babadağ, Dalyan & Kekova."
            },
            tuna_fishing: {
                title: "Hochseeangeln auf Thunfisch & Tauchen",
                description: "Thunfisch-Touren vor den Farmen bei Izmir sowie Tauchprogramme in Kaş & Fethiye (Partner-Showcase)."
            },
            hotels: {
                title: "Hotels & Ferienvillen",
                description: "Geo-Smart Buchung: Otelz.com & Trip.com (vor Ort ohne VPN), Booking.com & Zenhotels in 6 Küstenorten."
            },
            real_estate: {
                title: "Immobilien",
                description: "Markt- & Rechtsguide 2026 für Kauf (200.000-$-İkamet, Gesetz 7464) und Langzeitmiete in Dalaman, Fethiye, Göcek & Kaş."
            }
        }
    },
    tr: {
        badge: "HİZMETLERİMİZ",
        title: "Sahil Hizmetleri",
        subtitle: "Likya kıyılarında konforlu bir tatil ve konaklama için ihtiyacınız olan her şey: transfer organizasyonundan villa ve yat kiralamaya kadar.",
        moreDetails: "Daha Fazla Bilgi",
        items: {
            flights: {
                title: "Uçak Bileti ve Çarter (DLM)",
                description: "Yazlık dış hat çarterleri, yıl boyu İstanbul aktarmaları, DLM/AYT/BJV karşılaştırması ve Aviasales araması."
            },
            transfers: {
                title: "Transfer ve Taksi (DLM)",
                description: "Kiwitaxi ve GetTransfer ön rezervasyon, Vito VIP minibüsler, 2026 taksi tarifeleri ve TÜRSAB D2."
            },
            car_rental: {
                title: "Araç ve Scooter Kiralama (DLM)",
                description: "Depozitosuz Localrent, DiscoverCars terminal karşılaştırması, Yolcu360 TRY filoları, BikesBooking ve HGS."
            },
            yacht_rental: {
                title: "Yat Kiralama",
                description: "Göcek ve Fethiye koylarında unutulmaz bir tatil için geleneksel Türk guletleri, yelkenli ve motorlu yat kiralama."
            },
            excursions: {
                title: "Turlar ve Özel Rehberler",
                description: "Kokartlı özel rehberler (ToursByLocals, Tripster) ve grup/aktivite turları (GetYourGuide, Viator, Sputnik8)."
            },
            tuna_fishing: {
                title: "Orkinos Balıkçılığı ve Dalış",
                description: "İzmir orkinos çiftlikleri çevresinde av/gözlem turları ile Kaş ve Fethiye dalış merkezleri (iş ortağı vitrini)."
            },
            hotels: {
                title: "Oteller ve Tatil Villaları",
                description: "6 tatil beldesi için bütçe hesaplayıcı: Türkiye içi Otelz.com ve Trip.com (VPN’siz) ile Booking.com."
            },
            real_estate: {
                title: "Emlak ve Konut",
                description: "Dalaman, Fethiye, Göcek ve Kaş’ta 2026 satın alma maliyetleri, 7464 sayılı kanun ve uzun dönem kiralama rehberi."
            }
        }
    }
};

const ServicesPage = ({ params }: { params: { locale: string } }) => {
    const locale = params.locale || 'en';
    const t = translations[locale] || translations['en'];

    const localize = (path: string) => {
        if (!path || path === '#' || path.startsWith('http') || path.startsWith('tel:')) return path;
        const cleanPath = path.startsWith('/') ? path : `/${path}`;
        return `/${locale}${cleanPath}`;
    };

    return (
        <div className="flex flex-col min-h-screen bg-slate-50">
            
            <Header locale={locale} />
            <main className="flex-grow container mx-auto px-4 py-12 pb-20">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-cyan-600 font-black text-xs uppercase tracking-[0.3em] mb-2 block">{t.badge}</span>
                    <h1 className="text-4xl font-black text-slate-900 mb-4 uppercase italic">
                        {t.title}
                    </h1>
                    <p className="text-slate-500 font-medium">
                        {t.subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {servicesConfig.map((service, index) => {
                        const itemTranslation = t.items[service.key] || { title: service.key, description: "" };
                        return (
                            <div key={index} className="group bg-white rounded-[2.5rem] p-8 premium-shadow border border-slate-50 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300">
                                <div>
                                    <div className={`inline-flex items-center justify-center p-4 rounded-2xl ${service.color} text-white shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                        {service.icon}
                                    </div>
                                    <h3 className="font-black text-xl text-slate-900 mb-3 uppercase italic">
                                        {itemTranslation.title}
                                    </h3>
                                    <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
                                        {itemTranslation.description}
                                    </p>
                                </div>
                                <Link 
                                    href={localize(service.href)}
                                    className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-cyan-500 transition-colors mt-auto"
                                >
                                    {t.moreDetails} <FaChevronRight size={10} />
                                </Link>
                            </div>
                        );
                    })}
                </div>
            </main>
            
            <Footer locale={locale} />
        </div>
    );
};

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const locale = params.locale || 'en';
  const t = translations[locale] || translations['en'];
  return buildPageMetadata({
    locale,
    pathname: '/services',
    title: t.title,
    description: t.subtitle,
    image: '/hero-bg.jpg',
  });
}

export async function generateStaticParams() {
  return [
    { locale: 'en' },
    { locale: 'ru' },
    { locale: 'de' },
    { locale: 'tr' }
  ];
}

export default ServicesPage;