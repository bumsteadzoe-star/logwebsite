/**
 * Vercel Routing Middleware, on /open only: a shared place or event link gets a real link card.
 *
 * The page stays the static `src/pages/open.astro` (the hand-off to the app, the App Store
 * fallback). For `?place=` / `?event=` this asks Vouch's public `link-preview` function for the
 * card (name, kind · area, picture) and writes its Open Graph tags into that page
 * (`src/lib/openCard.ts`). Anything else, or a slow or failed lookup (1.5 s), serves the page as
 * before. People with the app never see this: iOS hands the link to the app before Safari loads it.
 */
import { injectCard, previewQuery, readCard } from './src/lib/openCard';

export const config = { matcher: ['/open', '/open/'] };

const PREVIEW_URL = process.env.LINK_PREVIEW_URL || 'https://auth.logsocial.app/functions/v1/link-preview';
const LOOKUP_MS = 1500;

/** Carry on to the static page (what `next()` from @vercel/functions returns, without its 200 KB). */
const next = () => new Response(null, { headers: { 'x-middleware-next': '1' } });

export default async function middleware(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const query = previewQuery(url.searchParams);
  if (!query) return next();
  try {
    const [cardRes, pageRes] = await Promise.all([
      fetch(`${PREVIEW_URL}?${query}`, { signal: AbortSignal.timeout(LOOKUP_MS) }),
      fetch(new URL('/open/index.html', url), { signal: AbortSignal.timeout(LOOKUP_MS) }),
    ]);
    const card = cardRes.ok ? readCard(await cardRes.json()) : null;
    if (!card || !pageRes.ok) return next();
    const html = injectCard(await pageRes.text(), card, url.toString());
    return new Response(html, {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=0, must-revalidate' },
    });
  } catch {
    return next();
  }
}
