import React from 'react';
import type { Metadata } from 'next';
import RealEstateHubPage, {
  buildRealEstateMetadata,
} from '@/app/components/real-estate/RealEstateHubPage';

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Promise<Metadata> {
  return buildRealEstateMetadata(params.locale);
}

export function generateStaticParams() {
  return ['en', 'ru', 'de', 'tr'].map((locale) => ({ locale }));
}

export default function ArticleRealEstatePage({
  params,
}: {
  params: { locale: string };
}) {
  return <RealEstateHubPage locale={params.locale} section="articles" />;
}
