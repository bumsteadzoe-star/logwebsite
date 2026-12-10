/**
 * Vercel Routing Middleware, on /open only: a shared place or event link gets a real link card.
 *
 * The page stays the static `src/pages/open.astro` (the hand-off to the app, the App Store
 * fallback). For `?place=` / `?event=` this asks Vouch's public `link-preview` function for the
 * card (name, kind · area, picture) and writes its Open Graph tags into that page
 * (`src/lib/openCard.ts`). Anything else, or a slow or failed lookup (1.5 s), serves the page as
 * before. People with the app never see this: iOS hands the link to the app before Safari loads it.
 *
 * A partner Polaroid link (`?partner=&ref=`, the Vouch × Cha Cha Matcha texts, 2026-12-10) gets its card from the
 * `partner-link` function instead ("Dani sent you $1 off Cha Cha Matcha"), with the Vouch mark as its picture.
 */
import { injectCard, partnerQuery, previewQuery, readCard } from './src/lib/openCard';

export const config = { matcher: ['/open', '/open/'] };

const PREVIEW_URL = process.env.LINK_PREVIEW_URL || 'https://auth.logsocial.app/functions/v1/link-preview';
const PARTNER_URL = process.env.PARTNER_LINK_URL || 'https://auth.logsocial.app/functions/v1/partner-link';
const PARTNER_IMAGE = 'https://www.get-vouch.com/og-image.png';
const LOOKUP_MS = 1500;

/** Carry on to the static page (what `next()` from @vercel/functions returns, without its 200 KB). */
const next = () => new Response(null, { headers: { 'x-middleware-next': '1' } });

export default async function middleware(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const partner = partnerQuery(url.searchParams);
  const query = partner ?? previewQuery(url.searchParams);
  if (!query) return next();
  try {
    const [cardRes, pageRes] = await Promise.all([
      fetch(`${partner ? PARTNER_URL : PREVIEW_URL}?${query}`, { signal: AbortSignal.timeout(LOOKUP_MS) }),
      fetch(new URL('/open/index.html', url), { signal: AbortSignal.timeout(LOOKUP_MS) }),
    ]);
    const read = cardRes.ok ? readCard(await cardRes.json()) : null;
    const card = read && partner ? { ...read, image: read.image ?? PARTNER_IMAGE } : read;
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
