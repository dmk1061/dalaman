import type { Metadata } from 'next';
import React from 'react';
import FloatingMenu from '../components/FloatingMenu';
import HtmlShell from '../components/HtmlShell';
import { SUPPORTED_LOCALES } from '@/lib/seo';

const verificationMeta = {
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : {}),
  ...(process.env.NEXT_PUBLIC_YANDEX_VERIFICATION
    ? { yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION }
    : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL('https://dalaman.info'),
  title: 'Dalaman.info — Путеводитель от Датчи до Каша',
  description:
    'Ваш экспертный гид по Бирюзовому побережью Турции: Датча, Мармарис, Кёйджегиз, Дальян, Даламан, Гёджек, Фетхие и Каш.',
  ...(Object.keys(verificationMeta).length > 0 ? { verification: verificationMeta } : {}),
};

export async function generateStaticParams() {
  return [
    { locale: 'en' },
    { locale: 'ru' },
    { locale: 'de' },
    { locale: 'tr' },
  ];
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const activeLocale = (SUPPORTED_LOCALES as readonly string[]).includes(params?.locale)
    ? params.locale
    : 'ru';

  return (
    <HtmlShell lang={activeLocale}>
      {children}
      <FloatingMenu />
    </HtmlShell>
  );
}
