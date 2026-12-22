// Language routing: Korea → /ko/, everywhere else → English.
// An explicit choice (?lang=xx from the language switch) is stored in a cookie and wins over country.

const PAGES = {
  '/': { en: '/', ko: '/ko/' },
  '/privacy': { en: '/privacy', ko: '/ko/privacy' },
  '/ko/': { en: '/', ko: '/ko/' },
  '/ko/privacy': { en: '/privacy', ko: '/ko/privacy' },
  '/zero-translator/': { en: '/zero-translator/', ko: '/ko/zero-translator/' },
  '/ko/zero-translator/': { en: '/zero-translator/', ko: '/ko/zero-translator/' },
  '/zero-translator/privacy': { en: '/zero-translator/privacy', ko: '/ko/zero-translator/privacy' },
  '/ko/zero-translator/privacy': { en: '/zero-translator/privacy', ko: '/ko/zero-translator/privacy' },
  '/zero-translator/support': { en: '/zero-translator/support', ko: '/ko/zero-translator/support' },
  '/ko/zero-translator/support': { en: '/zero-translator/support', ko: '/ko/zero-translator/support' },
  '/zero-translator/terms': { en: '/zero-translator/terms', ko: '/ko/zero-translator/terms' },
  '/ko/zero-translator/terms': { en: '/zero-translator/terms', ko: '/ko/zero-translator/terms' },
  '/amongai/': { en: '/amongai/', ko: '/ko/amongai/' },
  '/ko/amongai/': { en: '/amongai/', ko: '/ko/amongai/' },
  '/amongai/privacy': { en: '/amongai/privacy', ko: '/ko/amongai/privacy' },
  '/ko/amongai/privacy': { en: '/amongai/privacy', ko: '/ko/amongai/privacy' },
  '/amongai/terms': { en: '/amongai/terms', ko: '/ko/amongai/terms' },
  '/ko/amongai/terms': { en: '/amongai/terms', ko: '/ko/amongai/terms' },
};

// Crawlers see each URL as it is (hreflang links the two versions) instead of being sent by country.
const BOT = /bot|crawl|spider|slurp|yeti|daum|bingpreview|facebookexternalhit|embedly|google-extended|perplexity|claude|gptbot|chatgpt|applebot/i;

const COOKIE = 'lang';
const ONE_YEAR = 60 * 60 * 24 * 365;

function redirect(url, location, setLang) {
  const headers = new Headers({ Location: new URL(location, url).toString(), 'Cache-Control': 'no-store' });
  if (setLang) headers.append('Set-Cookie', `${COOKIE}=${setLang}; Path=/; Max-Age=${ONE_YEAR}; SameSite=Lax; Secure`);
  return new Response(null, { status: 302, headers });
}

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const page = PAGES[url.pathname];
  if (!page || (request.method !== 'GET' && request.method !== 'HEAD')) return next();

  const chosen = url.searchParams.get('lang');
  if (chosen === 'en' || chosen === 'ko') return redirect(url, page[chosen], chosen);

  const isKo = url.pathname.startsWith('/ko/');
  if (!isKo && !BOT.test(request.headers.get('User-Agent') || '')) {
    const cookie = (request.headers.get('Cookie') || '').match(/(?:^|;\s*)lang=(en|ko)\b/);
    const wantKo = cookie ? cookie[1] === 'ko' : request.cf?.country === 'KR';
    if (wantKo) return redirect(url, page.ko);
  }

  const res = await next();
  const out = new Response(res.body, res);
  if (!isKo) out.headers.set('Vary', 'Cookie');
  return out;
}
