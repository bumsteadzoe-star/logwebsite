# Vouch website — round 2 fixes (Dec 6, 2026)

Zoe's review of the first build, a full audit, and a section-by-section spec
for the page. Where this conflicts with `redesign-brief.md`, CLAUDE.md,
copy.md or design-notes.md, **this file wins**: update those files to match
in step 1.

**Big change in this version: the site goes dark.** The app is moving to
dark mode with more glass, so the site moves with it: a warm near-black
page, forest-green bands, glass used over photos, editorial serif type, and
real photos as the light source. See §2.

Work in the order of §10 (one session each). Screenshot every change at the
widths in §9 before calling it done.

**Never generate images.** No AI pictures, no stock, no illustrated
stand-ins, no hand-drawn "phone UI". Every photo and app screen comes from
the repo (§7a) or from Zoe (§7b). Where one is missing, build the slot, keep
it hidden in production, and list it in your summary as "needs from Zoe".

---

## 0. Zoe's direct feedback (non-negotiable)

1. **Keep the first hero** (headline + fan of photo prints + the
   word-by-word statement). **Delete the second hero** (the full-bleed forest
   photo with the glass card "Go where your friends go"). After the photo
   scroll, the page goes straight into the body.
2. **Rebuild the body**: today it's cluttered, sticks to the left with
   huge empty space, doesn't scale, and looks AI-generated. Follow §4.
3. **Remove every red/claret stamp** (hero print, camera-roll cell, final
   CTA, the "COMING SOON" badge).
4. **The logo is the quotation mark**, not the thumbprint:
   `public/brand/quote-mark.svg`. Use it in the nav, footer and favicon
   (neutral-50 on dark). Delete `public/brand/stamp-mark-*.png` and
   `src/components/Stamp.astro` once nothing imports them.
5. **Dark mode + glass + editorial** (§2), to match the app.
6. **Vouch cards look like Retro's printed photo card** (§2.6), built from
   the real "Finds on Vouch" photos (§7a).
7. **Primary layout references: Places by Raya, Partiful, Retro.** Dark
   execution references: Zoe's own app screen and social posts (refs 10,
   11), plus Opal (opalapp.com) and Partiful's black sections. Open them
   before starting.

## 1. Housekeeping first

- Commit the current state on a `redesign` branch.
- Remove junk: `node_modules 2/`, `.next/`, `publicimages/` if unused; add
  to `.gitignore`.
- Two dev servers are running (localhost:4321 = OLD site, 4322 = new).
  Kill both, run one.
- `public/fonts/` is empty, so Georgia Pro Light never loads. Add the
  licensed Light/Regular/Italic WOFF2 files (§7b) and wire them in
  `FontFaces.astro`.
- Update CLAUDE.md, `redesign-brief.md` §5–6, design-notes.md and copy.md
  to match this file: dark mode, no stamps, quote-mark logo, Retro cards,
  the body structure, centered compositions allowed, typing effect gone.

## 2. Design system (dark, glass, editorial)

### 2.1 Brand vision
A beautiful night-out magazine made by your friends. Warm near-black pages,
deep forest green, film-grain photos glowing out of the dark, big light
serif headlines in off-white, glass only where it sits over a photo, lots
of space. Refs: 02 (glass card over photo), 05 (rounded photo frames, green
band), 08 (Retro print card), 10 (the dark app: grey cards, glass tab bar),
11 (photo with a white "Vouched · Maya + 2 others" pill; green panel with
stacked photo cards).

### 2.2 Colour (tokens in global.css; never hardcode hex)
Don't use pure black (#000) or a flat single dark: layer three surfaces.

| Role | Token | Hex |
| --- | --- | --- |
| Page background | neutral-900 | `#161816` |
| Deepest band (footer, behind the hero fan) | neutral-950 | `#0C0D0E` |
| Cards, tiles, raised surfaces | neutral-800 | `#262825` |
| Brand bands (Rex, final CTA) | green-900 | `#052F17` |
| Deepest green (gradient end) | green-950 | `#021A0C` |
| Primary text | neutral-50 | `#F8F8F5` |
| Secondary text | neutral-400 | `#A3A39C` |
| Tertiary / captions | neutral-500 | `#7A7B75` (only at 14px+ on neutral-900) |
| Hairlines | `color-mix(in srgb, var(--color-neutral-50) 10%, transparent)` | |
| "Vouched" dot, small accents | green-300 | `#80AE8F` |
| Print cards (§2.6) | neutral-50 | `#F8F8F5` |

- Claret: effectively retired. At most a hover underline. No claret fills,
  badges or stamps.
- Photos do the colour work. A soft green glow is allowed behind Rex's
  phone (radial `green-700` at 30% fading to transparent), nowhere else.
- Add a subtle film-grain overlay on the page background (a tiny tiled
  noise PNG at 3–4% opacity, `pointer-events: none`). This is what makes
  dark editorial instead of dark "tech".

### 2.3 Glass (the app's language, used with restraint)
Glass is only allowed **over a photo or over a green gradient**, never over
flat neutral-900 (it disappears).
- Recipe: `background: color-mix(in srgb, var(--color-neutral-900) 45%, transparent); backdrop-filter: blur(20px) saturate(160%); border: 1px solid color-mix(in srgb, var(--color-neutral-50) 12%, transparent); box-shadow: inset 0 1px 0 color-mix(in srgb, var(--color-neutral-50) 14%, transparent);`
- Where: the nav pill (always over content), the chips on photo cards
  ("Vouched · Maya + 2 others", like ref 11, but glass-dark instead of
  white, or white pill exactly as ref 11), the "More Rex can do" tiles over
  the green band, the problem-section bubbles over the photo.
- Max two stacked glass layers. Never animate blur.

### 2.4 Type
- Display: Georgia Pro **Light** (300), neutral-50. Body: Georgia Regular,
  neutral-400 for paragraphs. Labels/nav: Georgia Pro small caps,
  letter-spacing .14–.18em, 12–13px, neutral-400.
- On dark, light serifs need a touch more size and air: never set Light
  below 24px; use Regular for anything smaller.
- Fluid scale:
  - Hero H1 `clamp(3rem, 7vw, 8rem)`, line-height 1.0, tracking -0.02em
  - Section H2 `clamp(2.25rem, 4.2vw, 4.5rem)`, line-height 1.05
  - Card/row title `clamp(1.5rem, 2vw, 2.25rem)`
  - Body `clamp(1.0625rem, 1.05vw, 1.1875rem)`, line-height 1.6, max 48ch
- One italic word per headline at most.
- Note for Zoe: the app UI uses a sans-serif (refs 10, 11) with a serif
  wordmark. The site stays Georgia-only as you specified; say if you want
  the site's small UI text (chips, bubbles, captions) to use the app's sans
  for consistency.

### 2.5 Shape, buttons, depth
- Radius: 12px chips, 20px cards and photo tiles, 32px large tiles and
  section tops, 999px pills.
- Primary button on dark: neutral-50 pill, green-900 text, 48px tall. On
  green bands: same. Secondary: text link in neutral-50 with underline.
  One CTA label everywhere: "Request an invite"; secondary "Already have a
  code? Download on the App Store".
- Depth: surfaces (900 → 800), photos and glass. Shadows only under print
  cards and phones: `0 24px 60px color-mix(in srgb, black 45%, transparent)`.
- Nothing is rotated except the print cards in the hero fan/burst and the
  problem screenshots.

### 2.6 The Vouch print card (Retro, ref 08) — the site's signature object
A real photo printed with a white border, like a Retro card, used for every
"someone went here" example on the site.

```
┌───────────────────────────┐  neutral-50 card, radius 6px,
│                           │  padding 10px 10px 0,
│        photo 4:5          │  photo radius 2px, object-fit cover
│                           │
│                           │
├───────────────────────────┤
│ Matcha House        Maya  │  left: place name, Georgia Light 28px, neutral-900
│ Café · New York    Dec 4  │  right: first name Georgia Regular 15px neutral-900,
└───────────────────────────┘  date 13px neutral-500; second line small caps
```
- Simpler than the old "Finds" cards: **no match %, no "second/third degree
  friend", no category colour chips.**
- Optional: the app's small circular "Vouched · Maya · Dec 4" badge (ref
  10/11) in the photo's top-right corner, white with green-900 text. This
  is the app's own badge, not the retired claret stamp. Use it only if Zoe
  confirms; otherwise leave it off.
- Sizes: 260–320px wide desktop, 72vw mobile. Shadow from §2.5. On the dark
  page the white print should glow; that's the point.

### 2.7 Layout system (fixes "stuck on the left")
- `--page-max: 1440px; --gutter: clamp(20px, 5vw, 96px);`
  `.container { width: min(var(--page-max), 100% - 2 * var(--gutter)); margin-inline: auto; }`
- 12-column grid, gap `clamp(16px, 2vw, 32px)`. Backgrounds full-bleed,
  content in the container. Centered compositions span 8 columns centered.
  No section leaves one side empty without a visual.
- Section rhythm: `padding-block: clamp(88px, 11vw, 176px)`, everywhere.
- Every section header: H2 + one line of body (Places/Partiful). Labels
  only on nav-target sections ("How it works", "Rex").

## 3. What to take from each reference

| Reference | Take this | Not this |
| --- | --- | --- |
| **Places by Raya** | Light serif headline + one plain line; tall rounded photo cards in a horizontal row; the city list with one italic selected city and a photo beside it; a short page; a tiny footer. | Its beige palette (we're dark), the typewriter "Curate your ___" box. |
| **Partiful** | Chat bubbles over a photo; the three-up row of tall tiles with real phone screens; **alternating feature rows on a dark section** (big title left, phone centered, one line + small button right); the "More than an invite" row of small tiles; the big centered city list; the photo-burst final CTA. | Neon colours, condensed sans, press logos, rating claims. |
| **Retro** | **The print card** (ref 08); a strip of photos that becomes one printed card on scroll; one idea, one object, almost no copy. | Its white background. |
| **Opal** | How a dark site stays warm: a moody textured photo behind a centered white headline, glass pill nav, generous darkness. | Its pure black and its video block. |
| **Zoe's app (ref 10)** | Grey raised cards on a dark page, glass tab bar, faces row, place name + one line under a photo. | Copying app UI as website sections. |
| **Zoe's social posts (ref 11)** | Full-bleed photo with a small pill "● Vouched · Maya + 2 others" and a big serif word ("with friends"); green panel with a stack of photo cards and one centered line. | — |

## 4. Page structure, section by section

Order: Hero → Problem → Three-up → Vouched (print cards) → Rex → Cities →
Final CTA → Footer. About six screens after the hero.

### 4.1 Hero (keep, trim, go dark)
- Background neutral-950 with grain. Headline "The places your people
  swear by." in neutral-50; CTA neutral-50 pill.
- The fan of prints becomes **Vouch print cards** (§2.6) using the photos
  already in `src/assets/hero/cards` (white borders glowing on dark).
- Keep the scatter, the word-by-word statement (neutral-50, the photo chip
  stays), and the pile.
- Delete `.story-window`, `.story-window__photo`, `.story-postcard`, their
  CSS, and the JS beats from .48 to 1 in `HeroStory.astro`, plus the forest
  images if unused. End the pin when the pile settles (~.45 of the old
  timeline); shrink `300svh` to ~`200svh`. On release the pile scrolls away
  and §4.2 follows directly.
- Remove the stamp. Reduced motion / no JS: headline, still fan, statement.

### 4.2 Problem: "Where should we go?" (Partiful bubbles-on-photo)
- Background neutral-900. Desktop: text cols 1–5, visual cols 6–12.
  Mobile: text first.
- H2 **"Where should we go?"** Body: "Every good rec gets lost in
  screenshots, saved Reels and voice memos. Then Friday comes and nobody
  knows."
- Visual: one tall rounded photo (20px, ~4:5) of friends out together
  (asset P1 from Zoe; until then use `src/assets/gallery2/dinner2.jpg` or
  another repo photo of a table). Over its left edge, three bubbles,
  offset like Partiful: glass-dark "where should we go friday", glass-dark
  "idk anywhere is fine", green-500 "ok not there tho".
- Behind the photo, 2–3 real screenshots from `src/assets/problem` (Notes
  list, saved Reel, Maps guide), 200–260px wide, ±3° rotation, slightly
  dimmed (85% brightness) so they read as the mess.
- Mobile: photo full width, bubbles over its bottom-left, screenshots drop
  out or become a small strip below.

### 4.3 Three-up: "One app. Everyone's places." (Partiful tiles)
- Background neutral-900. Centered header: label "How it works", H2 **"One
  app. Everyone's places."**, body "Where your friends go, what you've been
  to, and someone to book it."
- Three tall tiles (32px, ~3:4) on neutral-800 with a faint top-left
  highlight (inset hairline). Each holds a **real dark-mode app
  screenshot** in an iPhone frame, cropped by the tile's bottom edge.
  Under each, centered:
  1. **See where friends go** — "Every place has a face and their words behind it." (A1)
  2. **Your camera roll logs it** — "Vouch finds the places in your photos. Swipe to rate." (A2)
  3. **Ask Rex** — "Three picks your friends love, and the table booked." (A3)
- One centered CTA under the row.
- Desktop 3 columns; mobile horizontal snap carousel at 82% width.
- Until A1–A3 exist (needs from Zoe), hide this section.

### 4.4 Vouched: real places as Retro print cards
**This section ships now** with the eight real places in §7a.
- Background: green-900 band with 32px rounded top, a radial green-800 →
  green-950 gradient so it isn't flat (ref 11's green panel).
- Header (left, cols 1–6): H2 **"Where your friends actually go."** Body:
  "Real places, vouched by real members."
- Retro moment (the one body animation): a horizontal strip of the eight
  photos (like Retro's week strip) that, as it scrolls into view, settles
  into a row of **print cards** (§2.6), each with place, city and member.
  Then the row is a native horizontal scroller with snap; round glass
  arrows on desktop.
- Reduced motion: the row of print cards, static.
- Mobile: one card at 72vw, swipe.
- This replaces the old chapter visuals (overlapping photos + Maya note,
  3×3 camera roll, the polaroid) and the "People" section from the last
  version. Delete those.

### 4.5 Rex (Partiful's alternating dark rows)
- Background neutral-950 (so it separates from the green band above), with
  the soft green glow behind each phone (§2.2).
- Centered header: label "Rex", H2 **"Your friend who already knows. And
  books."**, body "Rex knows where your friends go, what you've saved and
  when you're free. Ask like you'd text a friend."
- Three rows (title cols 1–4, phone cols 5–8, copy + button cols 9–12),
  real Rex screenshots only:
  1. **Book the table** — "Checks the table and reserves through Resy." (R1)
  2. **Watch a full spot** — "Ask Rex to watch a booked-up restaurant. He'll ping you when a table opens." (R2)
  3. **Plan the whole day** — "A day or a trip stop by stop, with walk times between." (R3)
  Mobile: each row stacks title, phone, copy. Rows without their
  screenshot stay hidden.
- Then "More Rex can do": four glass tiles over a green-900 → green-950
  gradient strip, each a 2–3 word title + one italic example:
  **Your calendar** "When am I free for dinner?" · **The weather** "It's
  raining, somewhere cozy?" · **Text the group** "Send Dani the plan." ·
  **Reminders** "Remind me Monday at 9 to book."
- One quiet line: "Coming soon: decide as a group."
- Delete the 10-row ledger, the typing animation (it freezes mid-sentence),
  the "SCREENSHOT NEEDED" phone and the dashed COMING SOON box.

### 4.6 Cities (Places' list + photo)
**(needs Zoe to confirm cities; photos can come from §7a meanwhile)**
- Background neutral-900. H2 **"Wherever your friends are."** Body: "Vouch
  is growing city by city, and campus by campus."
- Left: vertical list in Georgia Light ~48px, neutral-500, the selected
  one neutral-50 italic. Right: a tall rounded photo of that city that
  swaps on hover/tap or every 4s (pause on hover; off under reduced
  motion).
- Cities with photos already in the repo: New York (Normal NYC, Matcha
  House), Los Angeles (Santa Paula Punch Bowls), Mexico City (Museo
  Anahuacalli), Paris, San Francisco, Seattle, Prague. Zoe confirms which
  to show and adds campuses (Stanford, Virginia Tech) if true.
- Mobile: city chips above one photo.

### 4.7 Final CTA (Partiful's photo burst)
- Full-bleed green-900 → green-950 radial, 32px rounded top. Centered H2
  **"Have you vouched for it yet?"**, body "Vouch is invite-only while we
  grow city by city.", neutral-50 pill, App Store link.
- Behind the text, the hero's print cards in a loose burst (Partiful's
  "Get the app"), so the page ends where it began. No stamp. Centered.

### 4.8 Footer
- neutral-950, one row desktop: quote-mark logo + "Vouch" left; links
  centered (How it works, Rex, For businesses, Privacy, Terms); socials +
  explore@get-vouch.com right. Second row: "Your friends know best." and
  "© 2026 Log Social, LLC". Spans the container; stacks on mobile.

### 4.9 Other pages
`/partnerships`, `/privacy`, `/terms` and the waitlist modal must adopt the
dark tokens too (modal: neutral-800 surface, glass backdrop). Check
contrast on every form field and error message.

## 5. Audit: what looks AI-generated now, and the fix

| Tell | Where | Fix |
| --- | --- | --- |
| Same template every section (label → headline → grey paragraph → decorative image) | Problem, chapters, Rex | Each section has its own composition (§4). |
| Tilted polaroids, postcards, paper cards everywhere | Hero window, chapters, CTA | Only print cards in the fan/burst and the problem screenshots tilt. |
| Stamps, perforations, paper borders | Throughout | Removed. |
| Typewriter text | Rex ledger | Removed. |
| Placeholder text shipped ("SCREENSHOT NEEDED…") | Rex phone | Hide empty slots in production. |
| Dashed "coming soon" box with a badge | Rex | One plain line. |
| Every heading the same size | Everywhere | Fluid scale (§2.4). |
| Small images floating in empty space | Chapters, polaroid | Fewer, bigger visuals. |
| Italic curly-quoted text in every row | Rex ledger | Italic only for example prompts. |
| Flat white page with no depth | Whole site | Dark layered surfaces, grain, photos as light. |

## 6. Copy changes (update copy.md)

| Where | Now | Change to |
| --- | --- | --- |
| Hero statement | "Vouch shows you where the people you trust actually go and what they thought. Rex, your planner, gets you the table." | Keep. |
| Second hero | "Go where your friends go." | Delete. |
| Problem | "Every good rec gets lost." + long body | H2 "Where should we go?" + "Every good rec gets lost in screenshots, saved Reels and voice memos. Then Friday comes and nobody knows." |
| How it works | Three long chapters | §4.3 titles and one-liners |
| "Rex turns it into a plan." | Chapter 3 | Delete. |
| Rex ledger | 10 rows | §4.5 rows + tiles |
| "COMING SOON · Decide as a group…" | — | "Coming soon: decide as a group." |
| Labels | THE PROBLEM / HOW IT WORKS / MEET REX | "How it works" and "Rex" only. |

Voice: sentence case, no exclamation points, none of "unlock / seamless /
elevate / curated / AI-powered", says what the person gets.

## 7. Images

### 7a. Real places already in the repo (use these throughout)
These are **all real places with real photos** from the old "Finds on
Vouch" section (`src/assets/gallery2/`). Use them as the example places
anywhere the site needs one: the print cards (§4.4), the problem photo
fallback, the cities photos, the CTA burst. Store their data once in
`src/data/places.ts` and import it everywhere.

| Photo | Place (Zoe to confirm/edit) | Category | City |
| --- | --- | --- | --- |
| `matcha.jpg` | Matcha House | Café | New York, NY |
| `thrift.jpg` | Normal NYC | Shopping | New York, NY |
| `nails.jpg` | Zorina Nail Studio | Beauty | San Francisco, CA |
| `dinner2.jpg` | Toulouse Petite | Dinner | Seattle, WA |
| `punchbowl.jpg` | Santa Paula Punch Bowls | Hike | Los Angeles, CA |
| `museum.jpg` | Museo Anahuacalli | Museum | Mexico City |
| `jardin2.jpg` | Jardin du Luxembourg | Park | Paris |
| `dog2.jpg` | Vzorkovna Club | Nightlife | Prague |

Member first name + date on each card: **needs from Zoe** (real members
who agree; first names only). Until then, show place and city only, no
invented names.

### 7b. What Zoe needs to provide
App screens: iPhone PNG 1179×2556, **dark mode**, clean status bar (9:41),
first names only. Photos: real, warm, 2000px+ long side.

| ID | What | Where | Path |
| --- | --- | --- | --- |
| P1 | Candid photo of 3–5 friends out together, vertical 4:5 (optional; §7a fallback works) | Problem | `src/assets/body/problem-friends.jpg` |
| A1 | Home feed (ref 10 style) or place page with friends' faces | Three-up 1 | `public/app/a1-friends.png` |
| A2 | Autolog swipe deck | Three-up 2 | `public/app/a2-autolog.png` |
| A3 | Rex answer with picks on the map | Three-up 3 | `public/app/a3-rex.png` |
| R1 | Rex pick with Reserve · Resy | Rex row 1 | `public/app/r1-book.png` |
| R2 | Table watch set, or the "a table opened" alert | Rex row 2 | `public/app/r2-watch.png` |
| R3 | Rex day or trip plan | Rex row 3 | `public/app/r3-plan.png` |
| N1 | Member first names (+ dates) for the 8 places in §7a, with permission | Print cards | `src/data/places.ts` |
| C1 | Which cities/campuses are live, plus a photo for any not in §7a | Cities | `src/assets/body/cities/` |
| F1 | Licensed Georgia Pro Light, Regular, Italic (WOFF2) | Whole site | `public/fonts/` |
| B1 | Yes/no: use the app's white "Vouched" circle badge on print cards? | §2.6 | — |

Never substitute stock, AI images or hand-drawn UI.

## 8. Motion
- One moment above the fold (the print-card fan) and one in the body (the
  Retro strip → print cards in §4.4). Optional: the city photo swap. No
  typing, parallax, hover-scale on everything, or animated blur.
- Carousels: native scroll with snap; arrows on desktop only.
- Everything respects `prefers-reduced-motion`.

## 9. Done means
- Screenshots at 375, 768, 1024, 1280, 1440, 1920 and 2560, every section.
  Nothing hugs the left; at ≥1920 content stays 1440 wide and centered.
- One hero. No stamps or thumbprint; quote-mark logo in nav, footer,
  favicon.
- Dark tokens only (§2.2); text contrast ≥ 4.5:1 (check neutral-400 and
  neutral-500 usage); no pure black; grain present.
- No placeholder text or empty frames visible; every hidden slot listed.
- No generated or stock imagery.
- No horizontal page scroll at 375.
- Lighthouse performance > 90 (watch backdrop-filter and the grain
  overlay), visible focus states (neutral-50 outline on dark), reduced
  motion works.
- copy.md, CLAUDE.md, redesign-brief.md, design-notes.md updated.

## 10. Order of work (one session each)
1. §1 housekeeping + update CLAUDE.md/brief/notes/copy.md to this file.
2. §0.3–0.4 (stamps out, quote-mark logo) + §2.2–2.5 dark tokens, grain,
   glass, buttons applied globally (nav, modal, footer, other pages).
3. §2.6 print card component + `src/data/places.ts` + §4.1 hero (one hero,
   dark, print-card fan).
4. §2.7 layout system + §4.2 problem + §4.3 three-up (hidden until A1–A3).
5. §4.4 vouched print cards + §4.5 Rex.
6. §4.6 cities + §4.7 CTA + §4.8 footer + §4.9 other pages.
7. §5 audit, §6 copy, §9 checklist with screenshots.
