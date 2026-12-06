# Project: Vouch — Marketing Site

## What this is

Marketing website for Vouch: where your people's favorite places live, with Rex to
turn them into plans. You see where the people you trust actually go and what they
thought; Rex, the planner inside the app, checks the table, books it and plans the day.

The site's single job: get the right visitor to request an invite (Vouch is
invite-only while it grows city by city), or download the app if they already have a
code. Audience is Gen Z and younger Millennials — people who are fluent in good design
and immediately detect templated work.

`redesign-brief.md` (Dec 2026) is the source of truth for the current redesign. If
this file and the brief disagree, the brief wins; flag the conflict rather than
picking silently.

Stack: Astro 5 + Tailwind 4 on Vercel. Keep: the waitlist modal and its referral step
("Refer 2 friends with great taste"), the SMS consent copy, `/privacy`, `/terms`,
`/partnerships`, and Vercel Analytics.

## Non-negotiables

- Responsive down to 375px. Test every layout change at mobile width before calling it done.
- Visible keyboard focus states on every interactive element.
- `prefers-reduced-motion` respected — all motion has a reduced fallback.
- No layout shift on load. Reserve space for images and fonts.
- Lighthouse performance stays above 90.

---

## Design system

### The idea: correspondence

A vouch is a stamp of approval passed between friends. The visual language is
correspondence: envelopes, postage stamps, polaroids, handwritten notes, cards laid on
photos. Carry that one idea through every section. That's what stops the site looking
AI-made; generic sections with a motif sprinkled on top don't count.

- **The Vouch stamp** (the circular fingerprint mark, the app's core brand element) is
  the recurring mark: the nav, the stamp on the hero card, the mark on every vouch.
- **Recs are postcards or notes from a friend:** a face, a name, a place, their words.
- **Perforated edges** belong to stamps. **Polaroids** appear here and there, not on
  every photo.
- Paper sits on photos and on other paper. Depth comes from overlap and layering, not
  shadows.

### Colour tokens

Use these exact values. Define them once, as Tailwind 4 `@theme` tokens in
`src/styles/global.css`, and never hardcode a hex anywhere else in the codebase.

```css
@theme {
  /* Green, built around Fresh-Cut. green-900 is the brand colour. */
  --color-green-50:  #EEF4F0;
  --color-green-100: #D7E6DC;
  --color-green-200: #AFCDB9;
  --color-green-300: #80AE8F;
  --color-green-400: #4E8A63;
  --color-green-500: #2C6A44;
  --color-green-600: #1A5232;
  --color-green-700: #0E4125;
  --color-green-800: #08381E;
  --color-green-900: #052F17;  /* Fresh-Cut */
  --color-green-950: #021A0C;  /* deepest surface */

  /* Neutrals: slightly warm greys, so they sit well next to the green and photos. */
  --color-neutral-0:   #FFFFFF;
  --color-neutral-50:  #F8F8F5;
  --color-neutral-100: #F2F1EC;
  --color-neutral-200: #E4E3DD;
  --color-neutral-300: #CBCAC3;
  --color-neutral-400: #A3A39C;
  --color-neutral-500: #7A7B75;
  --color-neutral-600: #5C5E59;
  --color-neutral-700: #3F413D;
  --color-neutral-800: #262825;
  --color-neutral-900: #161816;
  --color-neutral-950: #0C0D0E;

  /* Accent */
  --color-claret-500: #6B1520;
}
```

Derived values (opacity variants, tints for glass and paper) must be `color-mix()` or
`rgb(from ...)` off these tokens, not new hexes.

Ratio discipline:
- **Page:** neutral-50 and neutral-100.
- **Type and structure:** green-900. It also fills one or two full sections at most
  (the final CTA is one of them).
- **Photos do the colour work.**
- **Claret stays under 5%:** the stamp, one underline, a single word, hover states.
  Never a big button fill, never on every button.
- Secondary text sits in the neutral-600/700 range; hairlines in neutral-200/300.

### Typography

- **Display:** Georgia Pro Light, for the hero, section heads and pull quotes.
- **Body:** Georgia Regular.
- **Labels and nav:** Georgia Pro small caps with wide tracking. No sans-serif anywhere
  on the site. Playfair Display, Inter, DM Sans and DM Serif are retired; don't
  reintroduce them.

Scale (px): 12 / 14 / 17 / 22 / 32 / 48 / 72 / 120. Use only these steps (a fluid
`clamp()` between two adjacent steps is fine). Display leading 1.0–1.05, with slight
negative tracking at 48px and up. Body 17–18px, line-height 1.55, max ~62ch.

One italic word per headline at most, used on purpose, never as decoration.

**Licensing:** Georgia Pro needs a web font licence (Monotype/MyFonts). Never commit
font files we don't hold a licence for. Until the licensed WOFF2 files are in
`public/fonts`, the site falls back to system Georgia (no Light weight, no true small
caps), so every layout has to look right in both states.

### Glass: an accent, not the look

The hero is a big serif headline on a glass card over a full-bleed photo (reference
02). Elsewhere glass is rare. Where it is used, it has to read as real glass:

1. **Blur plus saturation.** `backdrop-filter: blur(20px) saturate(180%)`. Blur alone
   reads as a grey overlay.
2. **Specular edge.** A 1px light hairline on the top and left edges (an inset
   box-shadow or a gradient border).
3. **Something underneath.** Only ever over a photo. Glass over flat neutral is
   invisible.
4. **Two stacked levels at most.** Closer surfaces blur more.
5. **Performance.** `backdrop-filter` is expensive. Use it only where it earns its
   place, and never animate the blur radius.

### Layout and shape

- Hero: a full-bleed photo inside a rounded frame, with the pill nav sitting on the
  photo (05) and the headline on a glass card (02).
- Editorial and asymmetric: left-aligned text, photos of different sizes overlapping
  (06), alternating photo/text chapters. Don't centre everything.
- Tiny tracked labels, tall rounded photo cards and a lot of empty space (07). An
  oversized headline cropped by the viewport edge, once on the page at most (07).
- A deep green-900 section with a rounded top for the final CTA (05).
- One radius scale, used consistently: small for chips and stamps, 20–32px for cards,
  larger for the hero frame and section tops. No arbitrary values.

### Photography

Real photos from the team and users only (`src/assets/photos`, `src/assets/photos2`,
`src/assets/gallery2`): warm, grainy, film-like. No stock, no AI-generated images. App
screenshots appear in an iPhone frame (the Rex section). Where the right photo hasn't
been chosen yet, leave a clearly labelled placeholder that describes the shot, never
filler.

### Motion

One moment per section at most: the hero card settling in, recs dealing in like cards,
Rex's answer typing. Each has a `prefers-reduced-motion` fallback (content shown in its
final state, no transform). No hover-scale on every card, no parallax, no animated
blur. Excess animation is a primary tell of AI-generated design.

### Never (AI tells)

- Purple or blue gradients
- Emoji icons
- Three identical feature cards with icons
- Glass everywhere
- Drop shadows doing the depth work
- Centred everything
- "Unlock", "Elevate", "Seamless" (and the rest of the drop list under Copy)
- Fake testimonials, fake logos
- Stats nobody gave us

---

## Working conventions

### Design references

The moodboard lives in `references/redesign-2026-12/`. Take from each only what's
listed here. References are for *feel* (spacing rhythm, type treatment, material
quality, motion), never for copying layout or content.

- **01 envelopes/stamps:** the note-from-a-friend card, stamps, a polaroid tucked in.
- **02 Zoe's pick, "Quiet Escapes":** big serif headline on a glass card over a
  full-bleed photo. This is the hero.
- **03 / 04 palette:** the green scale, warm neutrals and the claret accent above.
- **05 Regal Crest:** full-bleed photo hero inside a rounded frame, pill nav, a deep
  green section with a rounded top, generous cream space.
- **06 élevate:** editorial photo grid, overlapping images of different sizes, huge
  lowercase display type, a muted olive section.
- **07 Daya:** oversized headline cropped by the viewport edge, tiny tracked uppercase
  labels, tall rounded photo cards, lots of empty space.

When I add a new reference, I'll tell you what specifically to look at. Pull that
quality, not the whole page.

### Copy

All site copy lives in `copy.md`. That file is the source of truth. When copy changes,
change it there and reflect it in the components — don't let strings drift between the
two.

Voice: short, declarative, warm, a little dry. Sentence case. No exclamation points, no
intensifiers. Talk like the friend who always knows a spot, not a startup. Name the
moment ("where should we go?"), not the idea.

- **Use their words:** spot · rec · where to go · worth it · been · go-to · try · the
  group chat · saved · plans · a table · "you have to go" · "trust me" · swear by
- **Never:** knowledge · shared brain · network effect · degree friend · experiences
  (vague) · taste graph · AI-powered · curated · hidden gem · seamless · unlock ·
  elevate · discover your next…

Claims:
- Rex's live abilities are exactly the "You say → Rex does" table in `copy.md`. Claim
  nothing beyond it as live.
- Reservations go through Resy: say "reserve through Resy". OpenTable only opens a link
  today, so never "book anywhere".
- Deciding as a group is not live. Always frame it as coming soon.
- Proof is real or absent. Vouches (photo, name, place, their own words) come from Zoe;
  never invent a quote, a name or a number. Stats come from Vouch Admin once confirmed.

### Decisions log

`design-notes.md` tracks what we've tried and why. Read it at the start of a session.
Append to it when we make a real directional decision or reject an approach, so we don't
circle back to something already ruled out.

---

## How to work with me

- Show me diffs before applying. I want to review layout and style changes.
- When I describe a visual problem vaguely ("this feels cramped"), use `@browser` to look
  at the rendered page yourself rather than guessing from the code.
- After any layout change, check mobile width before telling me it's done.
- If I ask for something that will look generic, say so and propose the alternative. I'd
  rather hear it than ship it.
- Small, reviewable changes. Don't refactor three components when I asked about one.
