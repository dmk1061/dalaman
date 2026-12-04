#!/usr/bin/env node
/**
 * Скрипт пакетной отправки всех URL из https://dalaman.info/sitemap.xml в IndexNow
 * (поддерживается Bing / ChatGPT Search и Яндексом).
 * Запуск: node scripts/submit-indexnow.mjs
 */

const HOST = 'dalaman.info';
const KEY = 'dalamaninfo2026indexnow8a4f9c2e1b';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const BATCH_SIZE = 10000;

async function main() {
  console.log(`Загрузка карты сайта: ${SITEMAP_URL}`);
  const sitemapRes = await fetch(SITEMAP_URL);
  if (!sitemapRes.ok) {
    throw new Error(`Не удалось загрузить sitemap.xml: HTTP ${sitemapRes.status}`);
  }
  const xml = await sitemapRes.text();

  const urls = [];
  const locRegex = /<loc>(.*?)<\/loc>/g;
  let match;
  while ((match = locRegex.exec(xml)) !== null) {
    const url = match[1].trim();
    if (url.startsWith(`https://${HOST}`)) {
      urls.push(url);
    }
  }

  const uniqueUrls = Array.from(new Set(urls));
  console.log(`Найдено уникальных URL: ${uniqueUrls.length}`);

  if (uniqueUrls.length === 0) {
    console.log('Список URL пуст, отправка отменена.');
    return;
  }

  for (let i = 0; i < uniqueUrls.length; i += BATCH_SIZE) {
    const chunk = uniqueUrls.slice(i, i + BATCH_SIZE);
    const payload = {
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList: chunk,
    };

    const res = await fetch(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });

    const bodyText = await res.text().catch(() => '');
    console.log(
      `Пакет ${Math.floor(i / BATCH_SIZE) + 1} (${chunk.length} URL): HTTP ${res.status} ${res.statusText}${bodyText ? ` — ${bodyText}` : ''}`
    );
  }
}

main().catch((err) => {
  console.error('Ошибка отправки IndexNow:', err);
  process.exit(1);
});
