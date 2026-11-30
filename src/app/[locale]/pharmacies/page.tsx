import { permanentRedirect } from 'next/navigation';

export async function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'ru' }, { locale: 'de' }, { locale: 'tr' }];
}

export default function PharmaciesRedirectPage({ params }: { params: { locale: string } }) {
  const activeLocale =
    params.locale === 'ru' ||
    params.locale === 'en' ||
    params.locale === 'de' ||
    params.locale === 'tr'
      ? params.locale
      : 'en';

  permanentRedirect(`/${activeLocale}/articles/useful-contacts#duty-pharmacies`);
}
