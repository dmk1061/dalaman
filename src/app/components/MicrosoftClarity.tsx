"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/site-config';

type ClarityQueueFn = ((...args: unknown[]) => void) & {
  q?: unknown[];
};

declare global {
  interface Window {
    clarity?: ClarityQueueFn;
  }
}

function isIgnoreSelfEnabled(): boolean {
  try {
    return window.localStorage.getItem('dalaman_ignore_analytics') === '1';
  } catch {
    return false;
  }
}

function resolveLocaleFromPath(pathname: string): string {
  const match = pathname.match(/^\/(ru|en|de|tr)(?:\/|$)/);
  return match ? match[1] : 'en';
}

/**
 * Глобальный компонент Microsoft Clarity: однократная загрузка тега,
 * передача статуса Cookie Consent, исключение /admin-stats и разметка локали.
 */
export default function MicrosoftClarity() {
  const clarityId = SITE_CONFIG.analytics.clarityProjectId;
  const pathname = usePathname();

  useEffect(() => {
    if (!clarityId) return;

    const currentPathname = pathname || '/';
    if (currentPathname.includes('/admin-stats')) return;
    if (isIgnoreSelfEnabled()) return;

    if (!document.querySelector('script[data-clarity-id]')) {
      if (typeof window.clarity !== 'function') {
        const queue: unknown[] = [];
        const clarityStub: ClarityQueueFn = Object.assign(
          function clarityStub() {
            // eslint-disable-next-line prefer-rest-params
            queue.push(arguments);
          },
          { q: queue }
        );
        window.clarity = clarityStub;
      }

      try {
        const savedConsent = window.localStorage.getItem('dalaman_cookie_consent') || '';
        if (savedConsent === 'accepted') {
          window.clarity('consent', true);
        } else if (savedConsent === 'essential') {
          window.clarity('consent', false);
        }
      } catch {
        // Игнорируем ошибку доступа к localStorage
      }

      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.clarity.ms/tag/${clarityId}`;
      script.setAttribute('data-clarity-id', clarityId);
      document.head.appendChild(script);
    }

    const activeLocale = resolveLocaleFromPath(currentPathname);
    window.clarity?.('set', 'locale', activeLocale);
  }, [pathname, clarityId]);

  return null;
}
