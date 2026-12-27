import { next } from '@vercel/functions';

export const config = {
  matcher: '/',
};

const BOT_UA_REGEX =
  /googlebot|google-inspectiontool|bingbot|yandex|baiduspider|duckduckbot|slurp|facebot|facebookexternalhit|twitterbot|linkedinbot|whatsapp|applebot|oai-searchbot|gptbot|claudebot|perplexitybot/i;

const COOKIE_LOCALE_REGEX = /(?:^|;\s*)sd_locale=(pt|en)(?:;|$)/;

function redirectToEnglish(request) {
  const origem = new URL(request.url);
  const destino = new URL('/en', origem);
  destino.search = origem.search;

  return new Response(null, {
    status: 307,
    headers: {
      Location: destino.toString(),
      'Cache-Control': 'private, no-store',
      Vary: 'x-vercel-ip-country, Cookie, User-Agent',
    },
  });
}

export default function middleware(request) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return next();
  }

  const userAgent = request.headers.get('user-agent') || '';
  if (BOT_UA_REGEX.test(userAgent)) {
    return next();
  }

  const cookieHeader = request.headers.get('cookie') || '';
  const cookieMatch = cookieHeader.match(COOKIE_LOCALE_REGEX);
  if (cookieMatch) {
    if (cookieMatch[1] === 'pt') {
      return next();
    }
    return redirectToEnglish(request);
  }

  const country = request.headers.get('x-vercel-ip-country')?.toUpperCase();
  if (country && country !== 'BR') {
    return redirectToEnglish(request);
  }

  return next();
}
