import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PUBLIC_FILE = /\.(.*)$/;
const LOCALES = ['en', 'ru', 'de', 'tr'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip public files, API, next internals
  if (
    PUBLIC_FILE.test(pathname) ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/api/') ||
    pathname === '/favicon.ico'
  ) {
    return;
  }

  // Check if pathname starts with a locale
  const pathnameHasLocale = LOCALES.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  // Если пользователь открыл корень '/', отдаём постоянный 301-редирект на /ru (чтобы Google не считал /ru дубликатом '/')
  if (pathname === '/') {
    request.nextUrl.pathname = '/ru';
    return NextResponse.redirect(request.nextUrl, 301);
  }

  // Прочие пути без префикса локали перенаправляем с 301 на /ru/[path]
  request.nextUrl.pathname = `/ru${pathname}`;
  return NextResponse.redirect(request.nextUrl, 301);
}

export const config = {
  matcher: [
    // Apply middleware to all paths except Next.js internals and APIs
    '/((?!_next|api|favicon.ico).*)',
  ],
};
