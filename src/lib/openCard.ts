/**
 * Link cards for /open (2026-12-02). Messages, WhatsApp, Slack and friends draw a card from a
 * page's Open Graph tags. /open is a static page ("Opening Vouch…"), so every shared place or event
 * link drew the same bare bubble. `middleware.ts` asks Vouch's `link-preview` function for the
 * place's or event's public facts and writes them in here; the page itself (the hand-off to the
 * app, the App Store fallback) is untouched. Pure, so `node --test` covers it.
 */

export type OpenCard = { kind: 'place' | 'event' | 'partner'; title: string; subtitle: string | null; image: string | null };

/**
 * A partner Polaroid link (`?partner=<store>&ref=<token>`, the Vouch × Cha Cha Matcha texts, 2026-12-10): the query for
 * the partner-link function's card, or null. The token and store are what the app puts in the text; anything else is not a
 * partner link.
 */
export function partnerQuery(params: URLSearchParams): string | null {
  const store = params.get('partner');
  const ref = params.get('ref');
  if (!store || !/^[a-z0-9_-]{1,40}$/i.test(store) || !ref || !/^[a-z0-9_-]{6,64}$/i.test(ref)) return null;
  return `t=${encodeURIComponent(ref)}&s=${encodeURIComponent(store)}&format=card`;
}

/** `place=<id>` / `event=<id>` for link-preview, or null when the link names neither (guides, posts, profiles: no card). */
export function previewQuery(params: URLSearchParams): string | null {
  const place = params.get('place');
  if (place && /^[A-Za-z0-9_-]{10,300}$/.test(place)) return `place=${encodeURIComponent(place)}`;
  const event = params.get('event');
  if (event && /^[a-z]{2,10}:[A-Za-z0-9_:.\-]{1,200}$/.test(event)) return `event=${encodeURIComponent(event)}`;
  return null;
}

/** A card from link-preview's JSON, or null for anything that isn't one. */
export function readCard(raw: unknown): OpenCard | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if ((r.kind !== 'place' && r.kind !== 'event' && r.kind !== 'partner') || typeof r.title !== 'string' || !r.title.trim()) return null;
  const subtitle = typeof r.subtitle === 'string' && r.subtitle.trim() ? r.subtitle.trim() : null;
  const image = typeof r.image === 'string' && /^https:\/\//.test(r.image) ? r.image : null;
  return { kind: r.kind, title: r.title.trim(), subtitle, image };
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/** The card's tags: the title becomes the card's title, the subtitle its line, the picture its image. */
export function cardTags(card: OpenCard, url: string): string {
  const desc = card.subtitle ?? (card.kind === 'event' ? 'An event on Vouch' : card.kind === 'partner' ? 'A friend vouched for it. Open it in Vouch.' : 'A place on Vouch');
  const tags = [
    `<title>${esc(card.title)}</title>`,
    `<meta property="og:site_name" content="Vouch" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(card.title)}" />`,
    `<meta property="og:description" content="${esc(desc)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta name="description" content="${esc(desc)}" />`,
  ];
  if (card.image) {
    tags.push(
      `<meta property="og:image" content="${esc(card.image)}" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:image" content="${esc(card.image)}" />`,
    );
  } else tags.push(`<meta name="twitter:card" content="summary" />`);
  tags.push(`<meta name="twitter:title" content="${esc(card.title)}" />`, `<meta name="twitter:description" content="${esc(desc)}" />`);
  return tags.join('\n    ');
}

/** The static /open page with the card's tags in place of its "Opening Vouch…" title; unchanged if it has no title. */
export function injectCard(html: string, card: OpenCard, url: string): string {
  const at = html.search(/<title>[^<]*<\/title>/i);
  if (at < 0) return html;
  return html.replace(/<title>[^<]*<\/title>/i, cardTags(card, url));
}
