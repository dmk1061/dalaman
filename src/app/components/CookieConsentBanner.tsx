"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaCookieBite } from 'react-icons/fa';

const CONSENT_STORAGE_KEY = 'dalaman_cookie_consent';

type LocaleCode = 'ru' | 'en' | 'de' | 'tr';

const BANNER_COPY: Record<
  LocaleCode,
  {
    text: string;
    privacyLink: string;
    acceptBtn: string;
    essentialBtn: string;
  }
> = {
  ru: {
    text: 'Мы используем cookies для анонимной аналитики и корректной работы партнёрских ссылок без наценок для вас.',
    privacyLink: 'Подробнее',
    acceptBtn: 'Принять',
    essentialBtn: 'Только необходимые',
  },
  en: {
    text: 'We use cookies for privacy-friendly analytics and affiliate link attribution at no extra cost to you.',
    privacyLink: 'Privacy Policy',
    acceptBtn: 'Accept',
    essentialBtn: 'Essential only',
  },
  de: {
    text: 'Wir verwenden Cookies für anonyme Analysen und Affiliate-Zuordnung ohne Mehrkosten für Sie.',
    privacyLink: 'Datenschutz',
    acceptBtn: 'Akzeptieren',
    essentialBtn: 'Nur notwendige',
  },
  tr: {
    text: 'Size ek maliyet yansıtmadan anonim analiz ve iş ortağı bağlantıları için çerezler kullanıyoruz.',
    privacyLink: 'Gizlilik',
    acceptBtn: 'Kabul et',
    essentialBtn: 'Yalnızca zorunlu',
  },
};

function resolveLocaleFromPath(pathname: string | null): LocaleCode {
  const m = (pathname || '').match(/^\/(ru|en|de|tr)(?:\/|$)/);
  if (m && (m[1] === 'ru' || m[1] === 'en' || m[1] === 'de' || m[1] === 'tr')) {
    return m[1];
  }
  return 'en';
}

/**
 * Компактный GDPR / Consent Mode v2 баннер согласия на cookies для всех 4 локалей.
 */
export default function CookieConsentBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if ((pathname || '').includes('/admin-stats')) {
      setVisible(false);
      return;
    }

    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved !== 'accepted' && saved !== 'essential') {
        setVisible(true);
      }
    } catch {
      setVisible(false);
    }
  }, [pathname]);

  if (!visible) return null;

  const locale = resolveLocaleFromPath(pathname);
  const t = BANNER_COPY[locale];

  const handleChoice = (choice: 'accepted' | 'essential') => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Игнорируем ошибку доступа к localStorage в приватном режиме
    }

    if (typeof window.gtag === 'function') {
      if (choice === 'accepted') {
        window.gtag('consent', 'update', {
          analytics_storage: 'granted',
          ad_storage: 'granted',
          ad_user_data: 'granted',
          ad_personalization: 'granted',
        });
      } else {
        window.gtag('consent', 'update', {
          analytics_storage: 'denied',
          ad_storage: 'denied',
          ad_user_data: 'denied',
          ad_personalization: 'denied',
        });
      }
    }

    const clarityFn = (window as Window & { clarity?: (...args: unknown[]) => void }).clarity;
    if (typeof clarityFn === 'function') {
      clarityFn('consent', choice === 'accepted');
    }

    setVisible(false);
  };

  return (
    <aside
      aria-label="Cookie consent"
      className="fixed bottom-16 lg:bottom-4 inset-x-3 sm:left-auto sm:right-4 sm:max-w-md z-50"
    >
      <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl p-4 space-y-3 text-slate-800">
        <div className="flex items-start gap-2.5">
          <FaCookieBite className="text-cyan-600 shrink-0 mt-0.5" size={16} />
          <p className="text-xs text-slate-600 leading-relaxed">
            {t.text}{' '}
            <Link
              href={`/${locale}/privacy`}
              className="font-bold text-cyan-700 hover:text-cyan-800 underline underline-offset-2"
            >
              {t.privacyLink}
            </Link>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
          >
            {t.essentialBtn}
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-extrabold transition-colors shadow-xs"
          >
            {t.acceptBtn}
          </button>
        </div>
      </div>
    </aside>
  );
}
