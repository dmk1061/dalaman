import { permanentRedirect } from 'next/navigation';

export function generateStaticParams() {
  return ['en', 'ru', 'de', 'tr'].map((locale) => ({ locale }));
}

export default function LegacyDivingRedirectPage({
  params,
}: {
  params: { locale: string };
}) {
  const activeLocale = ['en', 'ru', 'de', 'tr'].includes(params.locale)
    ? params.locale
    : 'en';

  permanentRedirect(`/${activeLocale}/services/tuna-fishing#diving-services`);
}
