import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import CityHub from '@/app/components/CityHub';
import { getMarkdownData, getLocationData } from '@/lib/markdown';
import { buildPageMetadata } from '@/lib/seo';
import path from 'path';
import fs from 'fs';

type LocationPageProps = {
  params: {
    locale: string;
    location: string;
  }
}

const locationNames: Record<string, Record<string, string>> = {
  en: { 'dacha': 'Datça', 'marmaris': 'Marmaris', 'dalyan': 'Dalyan', 'koycegiz': 'Köyceğiz', 'dalaman': 'Dalaman', 'gocek': 'Göcek', 'fethiye': 'Fethiye', 'kas': 'Kaş' },
  ru: { 'dacha': 'Датча', 'marmaris': 'Мармарис', 'dalyan': 'Дальян', 'koycegiz': 'Кёйджегиз', 'dalaman': 'Даламан', 'gocek': 'Гёджек', 'fethiye': 'Фетхие', 'kas': 'Каш' },
  de: { 'dacha': 'Datça', 'marmaris': 'Marmaris', 'dalyan': 'Dalyan', 'koycegiz': 'Köyceğiz', 'dalaman': 'Dalaman', 'gocek': 'Göcek', 'fethiye': 'Fethiye', 'kas': 'Kaş' },
  tr: { 'dacha': 'Datça', 'marmaris': 'Marmaris', 'dalyan': 'Dalyan', 'koycegiz': 'Köyceğiz', 'dalaman': 'Dalaman', 'gocek': 'Göcek', 'fethiye': 'Fethiye', 'kas': 'Kaş' }
};

const LocationPage = async ({ params }: LocationPageProps) => {
  const { locale, location } = params;
  const activeLocale = locale || 'en';

  const locationName = (locationNames[activeLocale] || locationNames['en'])[location] || location;
  const paths = getLocationData(location);
  const infoData = await getMarkdownData(paths.infoPath, activeLocale);

  if (!infoData) {
    notFound();
  }

  // Fetch all "Gems" (Beaches, Ruins, ToDo)
  const categoryLabelsByLocale: Record<string, { beach: string; ruine: string; todo: string }> = {
    ru: { beach: 'Пляж', ruine: 'История', todo: 'Место / Досуг' },
    en: { beach: 'Beach', ruine: 'History', todo: 'Place / Activity' },
    de: { beach: 'Strand', ruine: 'Geschichte', todo: 'Ort / Aktivität' },
    tr: { beach: 'Plaj', ruine: 'Tarih', todo: 'Yer / Aktivite' },
  };
  const catLabels = categoryLabelsByLocale[activeLocale] || categoryLabelsByLocale['en'];

  const gems: any[] = [];
  const categories = [
    { dir: 'beach', label: catLabels.beach, slugPart: 'beach' },
    { dir: 'ruine', label: catLabels.ruine, slugPart: 'sight' },
    { dir: 'todo', label: catLabels.todo, slugPart: 'sight' }
  ];

  for (const cat of categories) {
    try {
      const dirPath = path.join(process.cwd(), 'content', 'locations', location, cat.dir);
      if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
        const subDirs = fs.readdirSync(dirPath).filter(d => fs.statSync(path.join(dirPath, d)).isDirectory());
        for (const sub of subDirs) {
          const fullSubPath = path.join(dirPath, sub);
          const allFiles = fs.readdirSync(fullSubPath);
          const files = allFiles.filter(f => f.match(/\.(jpg|jpeg|png|webp)$/i));

          let displayName = sub;
          const localizedTxt =
            allFiles.find(f => f.toLowerCase() === `${sub.toLowerCase()}.${activeLocale}.txt`) ||
            allFiles.find(f => f.toLowerCase() === `${sub.toLowerCase()}.txt`) ||
            allFiles.find(f => f.endsWith('.txt'));

          if (localizedTxt) {
            try {
              const firstLine = fs.readFileSync(path.join(fullSubPath, localizedTxt), 'utf8').split(/\r?\n/)[0] || '';
              const cleaned = firstLine.replace(/^#+\s*/, '').trim();
              if (cleaned) {
                displayName = cleaned.split(/\s+[—–-]\s+/)[0].trim();
              }
            } catch { }
          }

          gems.push({
            name: displayName,
            label: cat.label,
            slug: sub,
            href: `/${location}/${cat.slugPart}/${sub}`,
            image: files.length > 0 ? `/api/images/locations/${location}/${cat.dir}/${sub}/${files[0]}` : null
          });
        }
      }
    } catch (e) { }
  }

  if (location === 'dalaman') {
    const dalamanPriority = ['Kayacik', 'kukurt', 'Sarsala', 'river', 'railstation', 'kalynda', 'Sarigerme'];
    gems.sort((a, b) => {
      const idxA = dalamanPriority.indexOf(a.slug);
      const idxB = dalamanPriority.indexOf(b.slug);
      return (idxA === -1 ? 999 : idxA) - (idxB === -1 ? 999 : idxB);
    });
  }

  if (location === 'gocek') {
    const gocekPriority = ['dresort', 'inlice', 'hamam', 'bedri', 'tersane', 'yassica'];
    gems.sort((a, b) => {
      const idxA = gocekPriority.indexOf(a.slug);
      const idxB = gocekPriority.indexOf(b.slug);
      return (idxA === -1 ? 999 : idxA) - (idxB === -1 ? 999 : idxB);
    });
  }

  // Determine Hero images
  const heroImages = location === 'dalaman'
    ? [
        '/api/images/locations/dalaman/beach/Kayacik/kayacik.jpg',
        '/dalaman1.jpg',
        '/api/images/locations/dalaman/beach/Sarsala/sarsala.jpg',
        '/api/images/locations/dalaman/todo/railstation/railstation.jpg',
        '/images/airport-dlm/hero-dlm-terminal.jpg',
      ]
    : location === 'gocek'
    ? [
        '/api/images/locations/gocek/beach/bedri/bedri.jpg',
        '/api/images/locations/gocek/beach/yassica/yassica.jpg',
        '/api/images/locations/gocek/beach/inlice/inlice.jpg',
        '/api/images/locations/gocek/beach/tersane/tersane.jpg',
        '/api/images/locations/gocek/beach/dresort/dresort.jpg',
      ]
    : gems.filter(g => g.image).map(g => g.image).slice(0, 5);

  if (heroImages.length === 0) {
    heroImages.push(`/api/images/locations/${location}/ruine/knidos/knidos.jpg`); // Default fallback
  }

  return (
    <div className="min-h-screen flex flex-col">
      
      <Header locale={activeLocale} />
      <main className="flex-grow">
        <CityHub
          location={location}
          locationName={locationName}
          info={infoData as any}
          beaches={gems.slice(0, 8)} // Pass mixed gems here
          images={heroImages}
          locale={activeLocale}
        />
      </main>
      
      <Footer locale={activeLocale} />
    </div>
  );
};

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { locale, location } = params;
  const activeLocale = locale || 'en';
  const locationName = (locationNames[activeLocale] || locationNames['en'])[location] || location;
  const paths = getLocationData(location);
  const infoData = (await getMarkdownData(paths.infoPath, activeLocale)) as {
    title?: string;
    description?: string;
    contentHtml?: string;
  } | null;

  if (!infoData) {
    return buildPageMetadata({
      locale: activeLocale,
      pathname: `/${location}`,
      title: activeLocale === 'ru' ? 'Локация не найдена' : 'Location Not Found',
      noIndex: true,
    });
  }

  const plainDesc = (infoData.contentHtml || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 158);

  return buildPageMetadata({
    locale: activeLocale,
    pathname: `/${location}`,
    title: infoData.title || locationName,
    description: infoData.description || plainDesc,
  });
}

export async function generateStaticParams() {
  const locations = ['dacha', 'marmaris', 'dalyan', 'koycegiz', 'dalaman', 'gocek', 'fethiye', 'kas'];
  const locales = ['en', 'ru', 'de', 'tr'];
  const params = [];
  for (const location of locations) {
    for (const locale of locales) {
      params.push({ location, locale });
    }
  }
  return params;
}

export default LocationPage;