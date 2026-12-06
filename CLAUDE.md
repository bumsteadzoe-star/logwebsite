# Project: Vouch — Marketing Site

## What this is

Marketing website for Vouch: where your people's favorite places live, with Rex to
turn them into plans. You see where the people you trust actually go and what they
thought; Rex, the planner inside the app, checks the table, books it and plans the day.

The site's single job: get the right visitor to request an invite (Vouch is
invite-only while it grows city by city), or download the app if they already have a
code. Audience is Gen Z and younger Millennials — people who are fluent in good design
and immediately detect templated work.

Sources of truth, in this order:
1. `redesign-fixes.md` (round 2, Dec 6 2026): the dark redesign and the
   section-by-section page spec. Its §7b lists what's still needed from Zoe.
2. `redesign-brief.md` (Dec 2026): positioning, language research, and the claims
   behind the Rex section.

If this file disagrees with either, they win, in that order. Flag the conflict rather
than picking silently.

Stack: Astro 5 + Tailwind 4 on Vercel. Keep: the waitlist modal and its referral step
("Refer 2 friends with great taste"), the SMS consent copy, `/privacy`, `/terms`,
`/partnerships`, and Vercel Analytics.

## Non-negotiables

- Responsive down to 375px, with no horizontal page scroll. Check every layout change
  at 375, 768, 1024, 1280, 1440, 1920 and 2560 before calling it done. At 1920 and up,
  content stays 1440 wide and centred.
- Visible keyboard focus states on every interactive element (a neutral-50 outline on
  dark).
- `prefers-reduced-motion` respected — all motion has a reduced fallback.
- No layout shift on load. Reserve space for images and fonts.
- Lighthouse performance stays above 90. Watch `backdrop-filter` and the grain overlay.
- Text contrast at least 4.5:1, or 3:1 for text 24px and up.
- **Never generate images.** No AI pictures, no stock, no illustrated stand-ins, no
  hand-drawn phone UI. Every photo and app screen comes from the repo or from Zoe.
  Where one is missing, build the slot, keep it hidden in production, and list it as
  "needs from Zoe".

---

## Design system

### The idea: a night-out magazine made by your friends

Warm near-black pages, deep forest green, film-grain photos glowing out of the dark,
big light serif headlines in off-white, glass only where it sits over a photo, and a
lot of space. The site follows the app, which is moving to dark mode with more glass
(ref 10).

- **The Vouch print card is the signature object:** a real photo printed with a white
  border, like a Retro card (ref 08). Every "someone went here" example on the site is
  one. One object carried through the page, not a motif sprinkled on generic sections.
- **The logo is the quotation mark** (`public/brand/quote-mark.svg`, drawn in
  `currentColor`): neutral-50 on dark, in the nav, the footer and the favicon. The
  thumbprint stamp is retired.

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
  --color-green-950: #021A0C;  /* deepest green */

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

  /* Retired accent: at most a hover underline. */
  --color-claret-500: #6B1520;
}
```

Derived values (opacity variants, glass tints, hairlines) must be `color-mix()` or
`rgb(from ...)` off these tokens, not new hexes.

Roles. Layer three dark surfaces; never one flat dark, never pure black.

| Role | Token |
| --- | --- |
| Page background | neutral-900 |
| Deepest bands: hero, Rex, footer | neutral-950 |
| Cards, tiles, raised surfaces | neutral-800 |
| Brand bands: Vouched, final CTA | green-900 → green-950 radial |
| Primary text, primary buttons | neutral-50 |
| Secondary text, labels | neutral-400 |
| Tertiary text | neutral-500, only at 24px and up (4.18:1 on neutral-900) |
| Hairlines | `color-mix(in srgb, var(--color-neutral-50) 10%, transparent)` |
| "Vouched" dot, small accents | green-300 |
| Print cards | neutral-50 |

- **Claret is retired.** At most a hover underline. No claret fills, badges or stamps.
- **Photos do the colour work.** One soft green glow is allowed, behind Rex's phones
  (a radial of green-700 at 30% fading to transparent), nowhere else.
- **Film grain:** a tiny tiled noise PNG over the page background at 3–4% opacity,
  `pointer-events: none`. It's what makes this dark editorial instead of dark "tech".

### Glass: the app's language, used with restraint

Glass goes only over a photo or over a green gradient, never over flat neutral-900,
where it disappears.

```css
background: color-mix(in srgb, var(--color-neutral-900) 45%, transparent);
backdrop-filter: blur(20px) saturate(160%);
border: 1px solid color-mix(in srgb, var(--color-neutral-50) 12%, transparent);
box-shadow: inset 0 1px 0 color-mix(in srgb, var(--color-neutral-50) 14%, transparent);
```

- **Where:** the nav pill; chips on photo cards ("● Vouched · Maya + 2 others", ref 11);
  the "More Rex can do" tiles over the green strip; the chat bubbles over the photo in
  the problem section.
- At most two stacked glass layers. Never animate the blur radius.

### Typography

- **Display:** Georgia Pro Light (300) in neutral-50, for the hero, section heads and
  card titles.
- **Body:** Georgia Regular. Paragraphs in neutral-400, max 48ch.
- **Labels and nav:** Georgia Pro small caps, letter-spacing .14–.18em, neutral-400,
  with caps reading at 12–13px. (With `font-variant-caps: all-small-caps`, that is
  roughly a 17px font size.)
- No sans-serif anywhere on the site. Playfair Display, Inter, DM Sans and DM Serif are
  retired; don't reintroduce them.
- **On dark, never set Light below 24px.** Use Regular for anything smaller.
- **Fluid scale:**

  | Role | Size | Leading |
  | --- | --- | --- |
  | Hero H1 | `clamp(3rem, 7vw, 8rem)` | 1.0, tracking -0.02em |
  | Section H2 | `clamp(2.25rem, 4.2vw, 4.5rem)` | 1.05 |
  | Card or row title | `clamp(1.5rem, 2vw, 2.25rem)` | — |
  | Body | `clamp(1.0625rem, 1.05vw, 1.1875rem)` | 1.6 |

- **Italic:** at most one word per headline, used on purpose. Otherwise italic is only
  for example prompts (what someone would say to Rex).

**Licensing:** Georgia Pro needs a web font licence (Monotype/MyFonts). Never commit
font files we don't hold a licence for. `FontFaces.astro` already loads
`GeorgiaPro-Light.woff2`, `-LightItalic`, `-Regular` and `-Italic` from `public/fonts`
when they exist. Until they do, the site falls back to system Georgia (no Light weight,
no true small caps), so every layout has to look right in both states.

### Shape, buttons, depth

- **Radius:** 12px chips, 20px cards and photo tiles, 32px large tiles and section
  tops, 999px pills. The print card is the one exception: 6px, with a 2px photo inside.
- **Primary button:** neutral-50 pill, green-900 text, 48px tall, on dark and on green
  alike. **Secondary:** a neutral-50 text link with an underline.
- **One CTA label everywhere:** "Request an invite". The secondary line is "Already
  have a code? Download on the App Store."
- **Depth** comes from surfaces (900 → 800), photos and glass. Shadows only under print
  cards and phones: `0 24px 60px color-mix(in srgb, black 45%, transparent)`.
- **Nothing is rotated** except the print cards in the hero fan and the final-CTA
  burst, and the screenshots in the problem section.

### The Vouch print card (ref 08)

```
┌───────────────────────────┐  neutral-50 card, radius 6px,
│                           │  padding 10px 10px 0,
│        photo 4:5          │  photo radius 2px, object-fit cover
│                           │
│                           │
├───────────────────────────┤
│ Matcha House        Maya  │  left: place name, Georgia Light 28px, neutral-900
│ Café · New York    Dec 4  │  right: first name, Georgia Regular 15px, neutral-900;
└───────────────────────────┘  date 13px neutral-600; second line in small caps
```

- No match %, no "second/third degree friend", no category colour chips.
- The date is neutral-600 (6.17:1 on the card). neutral-500, as the fixes file
  specifies, measures 4.01:1 there and fails the contrast rule.
- The app's small white circular "Vouched · Maya · Dec 4" badge (refs 10, 11) in the
  photo's top-right corner is optional, and only with Zoe's yes. It's the app's own
  badge, not the retired claret stamp.
- 260–320px wide on desktop, 72vw on mobile, with the shadow above. On the dark page
  the white print should glow; that's the point.

### Layout

- **Container:** `--page-max: 1440px; --gutter: clamp(20px, 5vw, 96px);`
  `.container { width: min(var(--page-max), 100% - 2 * var(--gutter)); margin-inline: auto; }`
- **Grid:** 12 columns, gap `clamp(16px, 2vw, 32px)`. Backgrounds run full-bleed;
  content sits in the container.
- **Centred compositions are allowed,** spanning the middle 8 columns. No section
  leaves one side empty without a visual.
- **Section rhythm:** `padding-block: clamp(88px, 11vw, 176px)` everywhere.
- **Section headers:** an H2 plus one line of body. Labels only on the sections the nav
  points to ("How it works", "Rex").

### Photography and app screens

- Real photos from the team and members only (`src/assets/photos`, `photos2`,
  `gallery2`, `hero/cards`) or supplied by Zoe: warm, grainy, film-like.
- **Example places** come from `src/data/places.ts`: the eight real places from the
  old "Finds on Vouch" section (`redesign-fixes.md` §7a). Member first names and dates
  appear only once Zoe supplies them, with permission. Until then, show place and city
  only.
- **App screens:** real dark-mode iPhone screenshots (1179×2556, 9:41 status bar,
  first names only) in an iPhone frame. A missing one leaves its slot hidden.

### Motion

- **One moment above the fold:** the print-card fan. The hero is a short pinned scroll
  story (about 200svh): the fan deals in, scatters while the statement reveals word by
  word, and gathers into a pile; then the page carries on.
- **One moment in the body:** the strip of photos settling into print cards (Vouched).
- **Optional:** the cities photo swap.
- No typing effects, parallax, hover-scale on everything, or animated blur.
- Carousels use native scroll with snap. Arrows on desktop only.
- Every moment has a `prefers-reduced-motion` fallback: content shown in its final
  state, no transform.

### Never (AI tells)

- Purple or blue gradients
- Emoji icons
- Three identical feature cards with icons
- Glass everywhere, or glass over flat dark
- Drop shadows doing the depth work
- Pure black, or one flat dark surface
- The same template in every section (label → headline → grey paragraph → decorative
  image)
- Content hugging the left with the other side empty
- Tilted polaroids, postcards and paper cards everywhere; stamps, perforations, paper
  borders
- Typewriter text
- Placeholder text or empty frames shipped ("SCREENSHOT NEEDED…"), dashed "coming
  soon" boxes
- Every heading the same size; small images floating in empty space
- Italic quoted text in every row
- "Unlock", "Elevate", "Seamless" (and the rest of the drop list under Copy)
- Fake testimonials, fake logos
- Stats nobody gave us

---

## Working conventions

### Design references

Take from each only what's listed. References are for *feel* (spacing rhythm, type
treatment, material quality, motion), never for copying layout or content.

**External sites (open them before layout work):** Places by Raya, Partiful, Retro and
Opal. What to take from each, and what not to, is the table in `redesign-fixes.md` §3.

**Moodboard (`references/redesign-2026-12/`):**
- **02 "Quiet Escapes":** glass over a photo, and the rule that glass needs a photo
  underneath.
- **03 palette:** the green scale and warm neutrals. (04, the claret accent, is
  retired.)
- **05 Regal Crest:** rounded photo frames; a green band with a rounded top.
- **08 Retro print card:** the print card.
- **09 old "Finds" cards:** the source of the eight real places' photos, and what not
  to do (match %, "degree friend", category chips).
- **10 the dark app:** grey raised cards on a dark page, glass tab bar, a faces row,
  place name and one line under a photo, the circular "Liked · Maya · Dec 4" badge.
- **11 social posts:** a full-bleed photo with a "● Vouched · Maya + 2 others" pill and
  one big serif word; a green panel with stacked photo cards and one centred line.
- **01 envelopes/stamps, 06 élevate, 07 Daya:** round 1 references, superseded. Don't
  take stamps, perforations, postcards or polaroids from 01.

When I add a new reference, I'll tell you what specifically to look at. Pull that
quality, not the whole page.

### Copy

All site copy lives in `copy.md`. That file is the source of truth. When copy changes,
change it there and reflect it in the components — don't let strings drift between the
two.

Voice: short, declarative, warm, a little dry. Sentence case. No exclamation points, no
intensifiers. Say what the person gets. Talk like the friend who always knows a spot,
not a startup. Name the moment ("where should we go?"), not the idea.

- **Use their words:** spot · rec · where to go · worth it · been · go-to · try · the
  group chat · saved · plans · a table · "you have to go" · "trust me" · swear by
- **Never:** knowledge · shared brain · network effect · degree friend · experiences
  (vague) · taste graph · AI-powered · curated · hidden gem · seamless · unlock ·
  elevate · discover your next…

Claims:
- Rex's live abilities are exactly the claims table in `copy.md` (it isn't shown on the
  page). Claim nothing beyond it as live.
- Reservations go through Resy: say "reserve through Resy". OpenTable only opens a link
  today, so never "book anywhere".
- Deciding as a group is not live. Always frame it as coming soon.
- Proof is real or absent. Member names, dates and quotes come from Zoe, with
  permission; never invent a quote, a name, a date or a number. Stats come from Vouch
  Admin once confirmed.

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
