# Project: Vouch — Marketing Site

## What this is

Marketing website for Vouch: where your people's favorite places live, with Rex to
turn them into plans. You see where the people you trust actually go and what they
thought; Rex, the planner inside the app, checks the table, books it and plans the day.

The site's single job: get the right visitor to **download Vouch**. One CTA everywhere,
"Download Vouch", linking to the App Store listing (`src/data/links.ts`). Audience is
Gen Z and younger Millennials — people who are fluent in good design and immediately
detect templated work.

Sources of truth, in this order:
1. `redesign-round5.md` (round 5, Dec 7 2026): a shorter page (Hero → Autolog → Rex →
   Network map → Closing), no separators or folios between sections, the real app
   icons in Rex's dock, and the network as a dot map of the world. Its §7 lists what's
   needed from Zoe; its §8 is the definition of done. Zoe's map brief (Dec 7, logged in
   `design-notes.md` under "Round 6") replaces its dot map with a real map.
2. `redesign-round4.md` (round 4, Dec 6 2026, night): three grounds (green, black,
   paper), glass photo frames instead of white borders, the app's stamp, "Download
   Vouch" as the only CTA, the autolog section, Rex's integrations dock, the network
   section. Round 5 overrides its page order, its folios and its network section.
3. `redesign-round3.md` (round 3, Dec 6 2026, evening): how to build real Liquid Glass
   (§2), the interaction set and the motion-spec method (§5). Round 4 overrides its
   "one black everywhere" and its section padding.
4. `redesign-fixes.md` (round 2): the dark redesign, the eight real places (§7a).
5. `redesign-brief.md` (Dec 2026): positioning, language research, and the claims
   behind the Rex section.

This file matches round 5 as of its step 1. If it disagrees with any of the above, they
win, in that order. Flag the conflict rather than picking silently.

Stack: Astro 5 + Tailwind 4 on Vercel. GSAP (core, ScrollTrigger, Flip) is allowed for
scroll-linked choreography; plain CSS for loops; no other motion libraries. Keep:
`/privacy`, `/terms`, `/partnerships`, Vercel Analytics. The waitlist modal
(`WaitlistModal.astro`, with its referral step and SMS consent copy) is kept but not
mounted: no CTA opens it until Zoe decides.

## Non-negotiables

- Responsive down to 375px, with no horizontal page scroll. Check every layout change
  at 375, 768, 1024, 1280, 1440, 1920 and 2560 before calling it done. At 1920 and up,
  content stays 1440 wide and centred.
- Visible keyboard focus on every interactive element (neutral-50 outline on dark,
  green-900 on paper).
- `prefers-reduced-motion`: every motion has an end-state fallback.
- `prefers-reduced-transparency: reduce` → glass becomes solid (neutral-800 on dark,
  neutral-50 on paper). `prefers-contrast: more` → stronger borders, no transparency.
- No layout shift on load. Reserve space for images and fonts.
- Lighthouse performance above 90 with the glass and motion on (test a throttled
  mid-range mobile profile). Watch `backdrop-filter`, refraction filters, ambient blurs
  and grain.
- Text contrast at least 4.5:1 (3:1 at 24px and up), including text on glass.
- **Never generate images.** No AI pictures, no stock, no illustrated stand-ins, no
  hand-drawn phone UI, no redrawn app icons. Every photo and app screen comes from the
  repo or from Zoe. Where one is missing, build the slot, keep it hidden in production,
  and list it as "needs from Zoe". Round 4 approves two exceptions to "from the repo":
  autolog placeholders and the Rex restaurant photo may be picked from Zoe's own
  computer (§4.4, §4.5), with a contact sheet and source paths for her approval before
  anything deploys.

---

## Design system

### The idea: a night-out magazine made by your friends

The page is a stack of sheets on three grounds, each with one job: **green** is Vouch
speaking (the hero and Rex), **black** is the stage for the product (UI, glass,
animation), **paper** is your friends' places as an editorial spread. Big light serif
headlines, real photos glowing in glass frames, a lot of space. The site follows the
app, which is dark with glass (ref 10).

- **The signature objects:** the photo card in a frosted glass frame (like the app's
  feed card) and the app's own stamp on it ("MAYA · Went here"). Every "someone went
  here" example on the site is one.
- **The logo is the quotation mark** (`public/brand/quote-mark.svg`, drawn in
  `currentColor`): in the nav, the footer and the favicon.

### Colour tokens

Use these exact values. Define them once, as Tailwind 4 `@theme` tokens in
`src/styles/global.css`, and never hardcode a hex anywhere else in the codebase. The one
exception is the favicon SVG (documented in the file).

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

  /* The iMessage scene only (round 4 §4.5): outgoing bubbles. */
  --color-imessage: #0B84FE;

  /* Ratings, the app's own (log-v2 src/theme.ts): Meh is amber, "Didn't
     like" is claret. Rating stamps only (Zoe, Dec 7). Amber takes
     neutral-900 ink. The claret thumbprint stays retired. */
  --color-amber-500: #C7900A;
  --color-claret-500: #6B1520;
}
```

Derived values (opacity variants, glass tints, hairlines, spotlights) must be
`color-mix()` or `rgb(from ...)` off these tokens, not new hexes.

### Grounds (round 4 §1.2)

| Ground | Surface | Job | Sections |
| --- | --- | --- | --- |
| Green | green-900 → green-950 radial + grain | Vouch speaking: the brand, and Rex | Hero, Rex |
| Black | neutral-900 + grain | The stage for the product | Autolog, Network map, Footer |
| Paper | neutral-100, no grain | Your friends' places, as a magazine spread | Closing + CTA |

Rhythm (round 5 §1): hero (green) → Autolog (black) → Rex (green) → Network map
(black) → Closing (paper) → footer (black). Every section switches ground. Nothing
sits between sections (no rules, folios or dividers): the rounded, overlapping tops are
the only separator.

- Paper is settled for the closing only (round 5); the all-dark fallback and
  `/lab/grounds` are gone.
- Each band has **40px rounded top corners** and overlaps the band before it by 40px,
  so sections read as stacked sheets.
- neutral-950 is for phone bezels only, never a section background. No green bands
  beyond the hero and Rex (and the paper-less fallback, if Zoe picks it).

**Type per ground.** Measured:

| | Headings | Body | Labels |
| --- | --- | --- | --- |
| Green | neutral-50 (13.85:1) | neutral-300 (8.96:1) | neutral-400 (5.81:1) |
| Black | neutral-50 | neutral-300 (10.86:1) | neutral-400 (7.04:1) |
| Paper | green-900 (13.03:1) | neutral-700 (9.13:1) | neutral-600 (5.80:1) |

neutral-500 fails on paper (3.78:1) and on neutral-900 below 24px (4.18:1).

**Buttons per ground.** On green and black: a Liquid Glass pill, neutral-50 text. On
paper: a solid green-900 pill, neutral-50 text (glass on flat paper is invisible). 48px
tall. One label: "Download Vouch".

### Making dark not flat (round 4 §1.3; every green and black section)

1. **One bright focal object, big:** phones, photo cards or the dock fill 40–60% of the
   section width on desktop. Headlines at full scale.
2. **Ambient light from the content:** behind the focal object, a blurred, darkened copy
   of its own photo (scale 1.2, blur 60px, opacity .30). One per section.
3. **A soft spotlight:** a large radial lift at the top-centre of the band (the ground
   colour plus ~5% lightness, fading out by 60%) and a gentle edge vignette. Never a
   coloured decorative gradient.
4. **Grain:** inline SVG `feTurbulence` noise at 3–5% on green and black; none on paper.
5. **Elevation by lightness:** raised surfaces one step lighter (neutral-800 on black,
   green-800 on green) with a top light line (`inset 0 1px 0` neutral-50 at 10–14%) and
   a hairline ring. Shadows only under floating objects.

The one green glow: green-700 at 30% behind Rex's dock.

### Glass: two materials (round 4 §2.2–2.3, Apple's HIG)

**Liquid Glass is for controls and navigation only:** the nav pill, "Download Vouch" on
dark grounds, chips and pills on photos ("● Vouched · Maya + 2 others"), the autolog rating
buttons, the Rex dock's notifications, the map's "Friends | Their friends | Locals like you" toggle, its zoom buttons, counter,
legend, card and city chips (never glass on the map itself). Build it
as round 3 §2 describes: layer 1 material (tint, blur + saturate, rim lights, lift),
layer 2 behaviour (pointer-follow highlight, press squish with a spring), layer 3
refraction where supported (SVG displacement in `backdrop-filter`, progressive). Clear
variant over photos, with a 35% neutral-900 dimming layer under text when the photo is
bright; regular variant elsewhere.

**Frosted material is for the content layer:** photo-card frames. It looks like glass,
without refraction or pointer effects, so the page stays calm.

- Max two stacked glass layers; at most ~6 refracting elements on screen.
- Never animate the blur radius.
- Glass needs detail behind it (a photo, the green gradient, an ambient blur).

### Typography

- **Display:** Georgia Pro Light (300), for the hero, section heads and card titles.
- **Body:** Georgia Regular. Max 48ch.
- **Labels, nav and captions:** Georgia Pro small caps, letter-spacing .14–.18em, caps
  reading at 12–13px (about 17px with `font-variant-caps: all-small-caps`).
- **No sans-serif,** with one exception: the system (SF) font inside the iMessage
  bubbles, so they read as real iMessage. Playfair Display, Inter, DM Sans and DM Serif
  are retired.
- **On dark, never set Light below 24px.** Use Regular for anything smaller.
- **Fluid scale:**

  | Role | Size | Leading |
  | --- | --- | --- |
  | Hero H1 | `clamp(3rem, 7vw, 8rem)` | 1.0, tracking -0.02em |
  | Section H2 | `clamp(2.5rem, 5vw, 5.5rem)` | 1.05 |
  | Card or row title | `clamp(1.5rem, 2vw, 2.25rem)` | — |
  | Place name on a photo card | 24px Light | — |
  | Body | `clamp(1.0625rem, 1.05vw, 1.1875rem)` | 1.6 |

- **Italic:** at most one word per headline, used on purpose. Otherwise only for a
  friend's own words under a place, and example prompts to Rex.

**Licensing:** Georgia Pro needs a web font licence (Monotype/MyFonts). Never commit
font files we don't hold a licence for. `FontFaces.astro` loads `GeorgiaPro-Light.woff2`,
`-LightItalic`, `-Regular` and `-Italic` from `public/fonts` when they exist. Until
then the site falls back to system Georgia, so every layout has to look right in both.

### Shape and depth

- **Radius:** 12px chips, 20px photos and cards, 28px photo-card frames, 32px large
  tiles, 40px band tops, 999px pills.
- **Rotation** only where it means something: hero fan and pile, marquee cards (±1.5°),
  network cards, stamps (−8° to +8°), autolog cards settling to 0.
- **Shadows** only under floating objects (photo cards, phones, the dock).

### The photo card (round 4 §2.3; `PhotoCard.astro` from step 3)

```
╭───────────────────────────────╮ frame radius 28px, padding 10px
│ ╭───────────────────────────╮ │ dark grounds: tint neutral-50 6%,
│ │        photo 4:5    (stamp)│ │ blur 24px, 1px ring neutral-50 14%,
│ ╰───────────────────────────╯ │ top light line, lift shadow
│  Matcha House                 │ paper: tint neutral-0 55%,
│  Café · New York              │ ring neutral-900 8%, soft shadow
╰───────────────────────────────╯ photo radius 20px
```

- On dark grounds, a blurred copy of the card's photo sits behind it, so the frost has
  colour to pick up.
- Place in Georgia Light 24px; meta in small caps. No category chips, no degree
  labels. The match % appears once on the site, in Rex's iMessage thread (Zoe asked
  for it).
- The white print border of round 2 is retired (`PrintCard.astro` is deleted).

### The Vouch stamp (round 4 §2.4: the app's own)

- A 64–72px neutral-50 disc, a 1px green-900 ring inset 4px; SVG `textPath` with the
  first name in small caps on the top arc, "Went here" / "Loved" / "Liked" in Georgia
  Italic in the centre, the date on the bottom arc. Green-900 type.
- Overlaps the photo's top-right corner, rotated −8° to +8°; presses in as the card
  enters (scale 1.2 → 1, 250ms spring).
- Friend: "MAYA · Went here · DEC 4". Friend of a friend: "JULES · Loved · via Maya".
- **Real names and dates only, from Zoe.** Until then the centre word only ("Vouched"),
  no name, no date. The retired claret thumbprint never comes back.

### Layout

- **Container:** `--page-max: 1440px; --gutter: clamp(20px, 5vw, 96px)`. The class is
  `.wrap` (Tailwind owns `.container`):
  `width: min(var(--page-max), 100% - 2 * var(--gutter)); margin-inline: auto;`
- **Grid:** 12 columns, gap `clamp(16px, 2vw, 32px)`. Backgrounds run full-bleed;
  content sits in the container.
- **Section rhythm:** `padding-block: clamp(96px, 11vw, 176px)`; header to focal object
  `clamp(40px, 5vw, 72px)`.
- **Section header:** the H2, then at most one line. No folios, numbers or rules
  (round 5 §2).
- **Alignment is chosen per section:** hero, Rex, the network map and the closing
  centred; Autolog split (text 4 columns left, stage 8 right). Never "left because
  default".

### Photography, app screens and icons

- Real photos only: the repo (`src/assets/photos`, `photos2`, `gallery2`, `hero/cards`,
  `places`), Zoe, or (for autolog and Rex only) Zoe's computer with her approval:
  warm, natural light, real places, film-like. Exclude documents, IDs, receipts,
  screenshots with names, numbers, messages or emails, anything private, blurry or dark
  shots, and identifiable strangers. Strip EXIF/GPS.
- **Example places** come from `src/data/places.ts`.
- **App screens:** real dark-mode iPhone screenshots (1179×2556, 9:41 status bar, first
  names only) in an iPhone frame. A missing one leaves its slot hidden.
- **Integration icons** (Resy, OpenTable, iMessage, Gmail, Google Calendar, Google
  Photos): official artwork, in `public/integrations/` (1024px originals, 168px copies
  for the page, resized only). Shown unmodified and in full colour with the iOS mask:
  radius 22.37%, 48–56px, a 1px inner hairline in neutral-50 at 10%, each with its app
  name. Rex's face from the app's assets (`public/brand/rex.png`). Never redrawn. Only
  integrations that are live: no Uber, DoorDash, Weather or Maps.
- **The world map** (Zoe's map brief, Dec 7; replaces round 5's dot map) is MapLibre GL
  with no tiles and no keys: Natural Earth land, coast, borders and a 30° graticule from
  `public/map/world.json` (`npm run build:map`, world-atlas), styled in our tokens,
  Mercator, max zoom 7. No basemap text; city labels are HTML in Georgia small caps.
  Poster images (`public/map/poster-*.jpg`) hold the space until MapLibre loads.
  Example data in `src/data/network-example.ts`; pin photos in `public/network/`.

### Motion (round 5, round 4 §6, round 3 §4–5)

- **Above the fold:** the card fan (deal-in, scatter, statement, pile, then the top card
  flips in 3D to show place, city and stamp).
- **Body, one main interaction per section:** the autolog Flip, the iMessage thread +
  the dock's rising notifications (Rex), the map's three-beat scroll story
  (friends pop in, their friends bloom out, locals ring once) and its fly-to chips
  (network), the closing cards' burst.
- **Global:** glass pointer highlight and press squish on controls, a slow grain drift.
- Every interaction explains the product; nothing decorative. Transforms and opacity
  only, 60fps, spring or expo easing, paused off-screen, an end state under reduced
  motion.
- **Build each one on `/lab/<name>` first** (dev-only routes from `src/lab/`, never in
  production), screenshot or record it, compare it with its reference, then integrate.
- **Write a motion spec first** (round 3 §5): reference, what it explains, trigger,
  choreography with durations, physics, end and idle states, constraints, proof, and
  the defaults to avoid.
- Avoid: fade-up-on-scroll everywhere, uniform stagger, linear easing, hover-scale on
  every card, typing effects other than iMessage's dots, parallax, animated blur,
  sparkles, glowing particles, network lines as decoration, "magic" shimmer.

### Never (AI tells)

- Purple or blue gradients (iMessage blue is a bubble colour, never a gradient)
- Emoji icons
- Three identical feature cards with icons
- Liquid Glass in the content layer, glass over flat colour, glass on glass on glass
- Drop shadows doing the depth work
- Pure black, or a flat dark band with nothing lit in it
- The same template in every section
- Content hugging the left with the other side empty
- White print borders, polaroids, postcards, perforations; the claret thumbprint
- Typewriter text
- Placeholder text or empty frames shipped; dashed "coming soon" boxes
- Every heading the same size; small images floating in empty space
- "Unlock", "Elevate", "Seamless" (and the rest of the drop list under Copy)
- Fake testimonials, fake logos, Google/Yelp branding on the stranger review
- Stats nobody gave us

---

## Working conventions

### Design references

Take from each only what's listed. References are for *feel* (spacing rhythm, type
treatment, material quality, motion), never for copying layout or content, with one
exception Zoe asked for: Rex's iMessage scene follows the composition of Partiful's
first screen (round 4 §4.5).

**External sites (open them before layout work):** Places by Raya (rolling words,
warmth), Partiful (one big bright object per dark section, white breaks, chat bubbles,
the photo burst), Retro (the week strip, a card that flips), Opal. Apple: the HIG
Materials page (Liquid Glass vs. standard materials), Apple Music's ambient
background, Apple Photos' Places and Memories (literal, deterministic motion for
autolog).

**Moodboard (`references/redesign-2026-12/`, local only):**
- **02 "Quiet Escapes":** glass over a photo.
- **03 palette:** the green scale and warm neutrals. (04, the claret accent, is
  retired.)
- **05 Regal Crest:** rounded photo frames; a band with a rounded top.
- **09 old "Finds" cards:** the source of the eight real places' photos, and what not
  to do (degree labels, category chips).
- **10 the dark app:** the feed card (the photo-card frame), the circular stamp, raised
  grey cards, glass tab bar, a faces row.
- **11 social posts:** a full-bleed photo with a "● Vouched · Maya + 2 others" pill and
  one big serif word.
- **01, 06, 07, 08:** superseded (stamps-as-decoration, élevate, Daya, the white Retro
  print border).

When I add a new reference, I'll tell you what specifically to look at. Pull that
quality, not the whole page.

### Copy

All site copy lives in `copy.md`. That file is the source of truth. When copy changes,
change it there and reflect it in the components — don't let strings drift between the
two.

Voice: short, declarative, warm, a little dry. Sentence case. No exclamation points, no
intensifiers. Say what the person gets, and how it feels, not how the feature works.
Talk like the friend who always knows a spot, not a startup.

- **Use their words:** spot · rec · where to go · worth it · been · go-to · try · the
  group chat · saved · plans · a table · "you have to go" · "trust me" · swear by
- **Never:** problem · AI · agent · knowledge · shared brain · network effect · degree
  friend · experiences (vague) · taste graph · AI-powered · curated · hidden gem ·
  seamless · unlock · elevate · discover your next…
- **CTA:** "Download Vouch", nothing else. Never "Request an invite", "Already have a
  code?" or "invite-only".

Claims:
- Rex's live abilities are exactly the claims table in `copy.md` (it isn't shown on the
  page). Claim nothing beyond it as live. Where round 4's copy goes past it (OpenTable
  booking, calendar writes, texting Rex over iMessage, Gmail), it's marked CONFIRM in
  `copy.md` until Zoe confirms.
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
