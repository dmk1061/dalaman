import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from "../components/Header";
import Hero from "../components/Hero";
import MainContent from "../components/MainContent";
import Sidebar from "../components/Sidebar";
import LeftSidebar from "../components/LeftSidebar";
import Footer from "../components/Footer";
import InteractiveMap from "./map/InteractiveMap";
import { buildPageMetadata, getSiteUrl, SUPPORTED_LOCALES } from '@/lib/seo';
import { getKaleidoscopeLocations } from '@/lib/kaleidoscope';

const homeMetaByLocale: Record<string, { title: string; description: string }> = {
    ru: {
        title: 'Dalaman.info — Путеводитель от Датчи до Каша (Мармарис, Фетхие, Дальян, Даламан)',
        description: 'Где Эгейское море встречается со Средиземным: Датча, Мармарис, Кёйджегиз, Дальян, Даламан и Сарыгерме, Гёджек, Фетхие, Олюдениз и Каш. Пляжи, маршруты, трансферы и советы.',
    },
    en: {
        title: 'Dalaman.info — Turquoise Coast Travel Guide (Datça, Marmaris, Dalaman, Fethiye, Kaş)',
        description: 'Where the Aegean meets the Mediterranean: Datça, Marmaris, Köyceğiz, Dalyan, Dalaman & Sarıgerme, Göcek, Fethiye, Ölüdeniz, and Kaş. Beaches, routes, airport transfers, and local tips.',
    },
    de: {
        title: 'Dalaman.info — Reiseführer von Datça bis Kaş (Marmaris, Dalaman, Fethiye)',
        description: 'Wo die Ägäis auf das Mittelmeer trifft: Datça, Marmaris, Köyceğiz, Dalyan, Dalaman & Sarıgerme, Göcek, Fethiye, Ölüdeniz und Kaş. Strände, Routen und lokale Tipps.',
    },
    tr: {
        title: 'Dalaman.info — Datça\'dan Kaş\'a Sahil Rehberi (Marmaris, Dalaman, Fethiye)',
        description: 'Ege ile Akdeniz\'in buluştuğu kıyı rehberi: Datça, Marmaris, Köyceğiz, Dalyan, Dalaman ve Sarıgerme, Göcek, Fethiye, Ölüdeniz ve Kaş. Plajlar, rotalar ve seyahat ipuçları.',
    },
};

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
    if (!(SUPPORTED_LOCALES as readonly string[]).includes(params.locale)) {
        return buildPageMetadata({
            locale: 'en',
            pathname: '',
            title: 'Page Not Found',
            noIndex: true,
        });
    }
    const locale = params.locale;
    const meta = homeMetaByLocale[locale] || homeMetaByLocale['en'];
    return buildPageMetadata({
        locale,
        pathname: '',
        title: meta.title,
        description: meta.description,
        image: '/hero-bg.jpg',
    });
}

export default function Home({ params }: { params: { locale: string } }) {
    if (!(SUPPORTED_LOCALES as readonly string[]).includes(params.locale)) {
        notFound();
    }
    const locale = params.locale;
    const locationsPool = getKaleidoscopeLocations(locale);
    const meta = homeMetaByLocale[locale] || homeMetaByLocale['en'];
    const siteUrl = getSiteUrl();

    const structuredData = [
        {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Dalaman.info — Turquoise Coast Travel Guide',
            url: `${siteUrl}/${locale}`,
            inLanguage: locale,
            description: meta.description,
        },
        {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Dalaman Guide (dalaman.info)',
            url: siteUrl,
            logo: `${siteUrl}/hero-bg.jpg`,
        },
    ];

    return (
        <div className="flex flex-col min-h-screen bg-slate-50">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />
            <Header locale={locale} />
            <Hero locale={locale} />

            <div className="portal-container flex-grow py-4 lg:py-6">
                <div className="flex flex-col lg:flex-row gap-6 items-start">
                    {/* Left Sidebar (Desktop) */}
                    <aside className="w-[275px] flex-shrink-0 hidden lg:block">
                        <LeftSidebar locale={locale} />
                    </aside>

                    {/* Center Main Content */}
                    <main className="flex-1 min-w-0 w-full">
                        <MainContent locale={locale} locationsPool={locationsPool} />
                    </main>

                    {/* Right Sidebar (Wide Desktop) */}
                    <aside className="w-[310px] flex-shrink-0 hidden xl:block">
                        <Sidebar locale={locale} />
                    </aside>
                </div>

                {/* Responsive Fallback Blocks for Mobile & Tablet so no navigation/planner content is lost */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 xl:hidden">
                    <div className="lg:hidden">
                        <LeftSidebar locale={locale} />
                    </div>
                    <div className="xl:hidden">
                        <Sidebar locale={locale} />
                    </div>
                </div>
            </div>

            {/* Full-bleed Regional Map (symmetrical with Hero banner above) */}
            <section className="w-full mt-4">
                <InteractiveMap locale={locale} variant="fullbleed" />
            </section>

            <Footer locale={locale} />
        </div>
    );
}
