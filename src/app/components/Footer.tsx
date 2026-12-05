import React from 'react';
import { FaEnvelope, FaCompass } from 'react-icons/fa';
import Link from 'next/link';
import VisitorAnalyticsWidget from '@/app/components/VisitorAnalyticsWidget';
import { SITE_CONFIG } from '@/lib/site-config';

type FooterProps = {
  locale?: string;
};

const Footer = ({ locale = 'ru' }: FooterProps) => {
  const localize = (path: string) => {
    if (!path || path === '#' || path.startsWith('http') || path.startsWith('tel:')) return path;
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    return `/${locale}${cleanPath}`;
  };

  const labels = {
    emailLabel:
      locale === 'ru'
        ? 'Почта для связи:'
        : locale === 'de'
        ? 'Kontakt:'
        : locale === 'tr'
        ? 'İletişim:'
        : 'Email:',
    contactPage:
      locale === 'ru'
        ? 'Форма обратной связи →'
        : locale === 'de'
        ? 'Kontaktformular →'
        : locale === 'tr'
        ? 'İletişim Formu →'
        : 'Contact Form →',
    privacyLink:
      locale === 'ru'
        ? 'Политика конфиденциальности и партнёрские ссылки'
        : locale === 'de'
        ? 'Datenschutz & Affiliate-Hinweis'
        : locale === 'tr'
        ? 'Gizlilik Politikası ve İş Ortaklığı'
        : 'Privacy Policy & Affiliate Disclosure',
    affiliateHint:
      locale === 'ru'
        ? 'Портал может получать партнёрскую комиссию с бронирований без доплаты для вас.'
        : locale === 'de'
        ? 'Dieses Portal kann bei Buchungen eine Affiliate-Provision ohne Mehrkosten für Sie erhalten.'
        : locale === 'tr'
        ? 'Bu portal, rezervasyonlardan size ek maliyet yansıtmadan iş ortaklığı komisyonu kazanabilir.'
        : 'This site may earn an affiliate commission from bookings at no extra cost to you.',
  };

  return (
    <footer className="bg-cyan-700 text-white py-5 pb-20 lg:py-5 border-t border-cyan-600/50">
      <div className="portal-container">
        <div className="flex flex-col items-center gap-2.5 text-xs text-cyan-100">
          {/* Row 1: Centered Logo + Contact Email + Contact Form + Compact Metrics */}
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5">
            <Link href={localize('/')} className="flex items-center gap-2.5 group flex-shrink-0">
              <div className="w-8 h-8 rounded-xl bg-white/15 text-white flex items-center justify-center shadow-xs group-hover:bg-white/25 transition-colors">
                <FaCompass size={16} />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-base font-extrabold tracking-tight text-white">
                  DALAMAN<span className="text-cyan-200">.INFO</span>
                </span>
                <span className="text-[11px] font-medium text-cyan-200/80">© 2026</span>
              </div>
            </Link>

            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="inline-flex items-center gap-1.5 text-white hover:text-cyan-200 transition-colors"
            >
              <FaEnvelope className="text-cyan-300 flex-shrink-0" size={12} />
              <span className="text-cyan-100/85">{labels.emailLabel}</span>
              <span className="font-semibold">{SITE_CONFIG.contactEmail}</span>
            </a>

            <Link
              href={localize('/contacts')}
              className="inline-block px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs transition-colors"
            >
              {labels.contactPage}
            </Link>

            <VisitorAnalyticsWidget variant="footer-inline" locale={locale} />
          </div>

          {/* Row 2: Centered Quiet Privacy & Affiliate Disclosure Link */}
          <div className="text-center">
            <Link
              href={localize('/privacy')}
              title={labels.affiliateHint}
              className="text-[11px] text-cyan-200/75 hover:text-white underline decoration-cyan-300/40 underline-offset-2 transition-colors"
            >
              {labels.privacyLink}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
