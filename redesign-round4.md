# Vouch website — round 4 (Dec 6, 2026, night) — v2

Zoe's review of round 3, a full audit, the colour and glass system rooted
in research, and the final page spec. Builds on `redesign-round3.md` and
`redesign-fixes.md`; **where they conflict, this file wins.** Update
CLAUDE.md, design-notes.md and copy.md to match in step 1.

Keep using: the `frontend-design` skill, the motion-spec method (round 3
§5), `/lab/<name>` prototypes recorded before integrating, real photos only
(never generated or stock), `src/data/places.ts`.

---

## 0. Zoe's direct feedback (non-negotiable)

1. **The hero is dark green.** Green is also allowed in the body, but only
   with a design reason (§1).
2. **No white print borders.** Photos sit in a subtle glass frame like the
   app's feed card (ref 10). §2.3.
3. **"For businesses" moves to the footer only.** Nav: logo · How it works
   · Rex · [Download Vouch].
4. **Every CTA says "Download Vouch"** and links to
   `https://apps.apple.com/us/app/vouch-trusted-discovery/id6763411702`.
   Delete every "Already have a code? Download on the App Store." line
   (HeroStory, ThreeUp, RexSection, FinalCta, Nav sheet) and "Vouch is
   invite-only while we grow city by city." The main CTAs no longer open
   the waitlist modal; keep the file unused until Zoe decides.
5. **Autolog section** with a camera roll → labelled places animation
   (§4.4). It replaces Cities ("Wherever your friends are"), which
   duplicated the Vouched photos.
6. **Rex: far less text**, shown through the live integrations (§4.5).
7. **Final section shows the extended network** with the app's stamp
   ("Maya went here", friend-of-a-friend). §4.6.
8. **The app's stamp is back in its app form** (ref 10: white disc,
   green-900 type). It replaces the retired claret thumbprint. §2.4.
9. **The backgrounds must not look flat** (§1.3), learning from Partiful.

## 1. Colour system (decided; rooted in research)

### 1.1 What the research says
- **Partiful's dark sections are actually flat black.** They don't feel
  flat because each has **one big, bright focal object** (a phone with a
  light screen, a full-colour photo) and **huge type**, and because dark
  sections **alternate with white ones** (the reviews and the "Get the
  app" burst), so the eye gets rhythm and rest.
- **Dark UI guidance** (Gradiently, Sean Geng's dark elevation, Atalier):
  never pure black; show elevation with **lighter surfaces**, not
  shadows; give raised surfaces a **top light line + hairline ring**;
  dark gradients band, so add **fine grain**; keep bright colour to
  **small areas**; off-white text, not pure white.
- **Apple's Liquid Glass guidance (HIG, Materials):** Liquid Glass is a
  **functional layer for controls and navigation that floats above
  content**; **don't use it in the content layer**; don't stack glass on
  glass; use the **clear** variant only over photos/video, with a dimming
  layer when the media is bright; standard (frosted) materials are for
  separating things within content.

### 1.2 Three grounds, each with one job
| Ground | Token | Job (the design reason) | Sections |
| --- | --- | --- | --- |
| **Green** | green-900 → green-950 radial + grain | **Vouch speaking**: the brand, and Rex (Rex is green in the app). Bookends the page. | Hero, Rex |
| **Black** | neutral-900 `#161816` + grain | **The stage for the product**: where app UI, glass controls and animations perform best. | Group chat, Autolog, Footer |
| **Paper** | neutral-100 `#F2F1EC`, no grain | **Your friends' places, as an editorial spread**: real photos read like a magazine page; gives the eye rest between dark sections (Partiful's white breaks, Places' warmth). | Where your friends go, Your network + CTA |

Page rhythm (every section switches ground, so nothing blends):
**Hero (green) → Group chat (black) → Where your friends go (paper) →
Autolog (black) → Rex (green) → Your network + CTA (paper) → Footer
(black).**

- Each band starts with **40px rounded top corners** and overlaps the
  previous band by 40px, so sections read as stacked sheets. Same radius
  everywhere.
- **Type per ground:** green and black: neutral-50 headings,
  neutral-300 body (#CBCAC3, ≥ 9:1). Paper: green-900 headings,
  neutral-700 body. Labels: neutral-400 on dark, neutral-600 on paper.
- **Buttons per ground:** on green/black, liquid-glass pill (§2.2) with
  neutral-50 text; on paper, solid green-900 pill with neutral-50 text
  (glass on light flat paper is invisible).
- **Fallback to try in `/lab/grounds`:** an all-dark version (green +
  black only, no paper). Build both for the hero → network sequence,
  screenshot side by side, and let Zoe choose before integrating. Default
  is the three-ground version above.
- Retire: claret anywhere; neutral-950 as a section background (bezels
  only); green bands in places not listed above.

### 1.3 Making dark not flat (apply to every green and black section)
1. **One bright focal object per section, big.** Phones, photo cards or
   the dock occupy 40–60% of the section width on desktop. Headlines at
   the full scale (`clamp(2.5rem, 5vw, 5.5rem)`), not small top-left text.
2. **Ambient light from the content:** behind the focal object, a
   blurred, darkened copy of its own photo (scale 1.2, blur 60px, opacity
   .30), like Apple Music's ambient background. One per section.
3. **A soft spotlight:** a large radial lift at the top-centre of the
   band (+5% lightness of the ground colour, fading out by 60%) and a
   gentle edge vignette. Never a coloured decorative gradient.
4. **Grain:** inline SVG `feTurbulence` noise at 3–5% on green and black
   (none on paper). Also stops gradient banding.
5. **Elevation by lightness:** raised surfaces are one step lighter
   (neutral-800 on black, green-800 on green) with a top light line
   (`inset 0 1px 0` neutral-50 at 10–14%) and a hairline ring; ambient
   shadows only under floating objects.

## 2. Components

### 2.1 Editorial frame (shared by all sections)
- Container 1440 / gutters `clamp(20px, 5vw, 96px)` / 12-column grid.
- Section header pattern: small-caps folio label with a number ("01 —
  Your friends", "02 — Autolog", "03 — Rex") on a hairline rule, then the
  H2, then at most one line. Folios give the magazine structure.
- Alignment is a deliberate choice per section (stated in §4), never
  "left because default".
- `padding-block: clamp(96px, 11vw, 176px)`; headers to focal object
  gap: `clamp(40px, 5vw, 72px)`.

### 2.2 Liquid glass, used where Apple uses it
**Real Liquid Glass (refraction, specular rim, pointer highlight, press
squish; round 3 §2 layers 1–3) only on controls and navigation:** nav pill,
"Download Vouch" on dark grounds, chips/pills on photos ("● Vouched · Maya
+ 2 others"), the chat bubbles over the photo, the rolling-word slots,
the autolog Loved/Liked/Meh buttons, the Rex dock and its notifications.
- Clear variant over photos with a 35% neutral-900 dimming layer under
  text when the photo is bright; regular variant elsewhere.
- Max two stacked glass layers; ≤ 6 refracting elements on screen.
- Accessibility: `@media (prefers-reduced-transparency: reduce)` → solid
  neutral-800 (dark) or neutral-50 (paper) surfaces; `@media
  (prefers-contrast: more)` → stronger borders, no transparency. Text on
  glass ≥ 4.5:1.

### 2.3 Photo card with a glass frame (content layer)
Follows the app's feed card (ref 10) but uses a **standard frosted
material**, not full Liquid Glass (Apple: no Liquid Glass in the content
layer). It looks like glass, without refraction or pointer effects, so the
page stays calm and professional.
```
╭───────────────────────────────╮ frame radius 28px, padding 10px
│ ╭───────────────────────────╮ │ dark grounds: tint neutral-50 6%,
│ │        photo 4:5    (stamp)│ │ blur 24px, 1px ring neutral-50 14%,
│ ╰───────────────────────────╯ │ top light line, lift shadow
│  Matcha House                 │ paper ground: tint neutral-0 55%,
│  Café · New York              │ ring neutral-900 8%, soft shadow
╰───────────────────────────────╯ photo radius 20px
```
- Behind each card (dark grounds), a blurred copy of its photo (§1.3.2) so
  the frost has colour to pick up.
- Place: Georgia Light 24px; meta in small caps. No match %, no degree
  labels, no category chips. Rename to `PhotoCard.astro`; delete
  `PrintCard` if unused.

### 2.4 The Vouch stamp (from the app)
- 64–72px white disc (neutral-50), 1px green-900 ring inset 4px; SVG
  `textPath`: top arc first name in small caps, centre "Went here" /
  "Loved" / "Liked" in Georgia Italic, bottom arc date. Green-900 type.
- Overlaps the photo's top-right corner, rotated −8° to +8°; presses in
  when the card enters (scale 1.2 → 1, 250ms spring).
- Variants: friend "MAYA · Went here · DEC 4"; friend of a friend
  "JULES · Loved · via Maya".
- Real names/dates only (from Zoe). Until then, centre word only
  ("Vouched"), no name, no date.

## 3. Audit of the round-3 build (fix all)
| Issue | Fix |
| --- | --- |
| Dark sections feel flat and samey | §1.2 grounds + §1.3 recipe |
| Hero doesn't feel like an opening | Green hero |
| White print borders glare | §2.3 frames |
| Business link in nav dilutes the consumer pitch | Footer only |
| Two CTAs everywhere | "Download Vouch" only |
| Cities duplicates Vouched | Replaced by Autolog |
| Rex is a wall of text | §4.5 |
| Final CTA photos mean nothing | §4.6 network |
| Headers all the same small top-left pattern | Folios + chosen alignment + full scale |
| Glass used inconsistently (content and controls alike) | §2.2 vs §2.3 split |
| Copy explains features, not feelings | §5 |

## 4. Page, section by section

### 4.1 Hero — green, centred
- Green ground (§1.2), spotlight, grain. Glass nav floats over it.
- H1 **"The places your people swear by."** Sub: **"See where your
  friends go. Let Rex plan the rest."** CTA: glass **"Download Vouch"**.
- Card fan = §2.3 photo cards (2–3 carry stamps). Keep scatter →
  statement → pile → top-card flip (the back shows place, city, stamp).
- Statement, text only: **"Vouch shows you where the people you trust
  actually go, and what they thought."**
- The green hands off to black via the 40px rounded top of the next band.

### 4.2 01 — Group chat — black, centred
- H2 **"Better than five stars."** Line: **"Not strangers' reviews. Your
  friends' places, and what they really thought."**
- **Changed so it doesn't repeat Rex's iMessage scene (§4.5), which now
  owns the chat-bubbles-on-a-photo idea.** Focal object (big, centred):
  "review vs. vouch". A plain, unbranded stranger-review card sits first
  (grey stars "4.2 ★ · 1,284 reviews", a generic line like "Great vibes!
  Service was ok."), slightly dimmed. As the section enters, a §2.3 photo
  card of a real place slides over it, the stamp presses on ("MAYA · Went
  here"), and a glass chip appears: "● Vouched · Maya + 2 others", with
  Maya's line in italics under the place name. The review card fades to
  20%. Ambient blur of the photo behind. No Google/Yelp logos or names.

### 4.3 02 — Where your friends go — paper, full-bleed marquee
- H2 with rolling words in glass slots (light variant on paper): **"Your
  friends' favorite [café] in [New York]."** No paragraph. Centred.
- Infinite, slow marquee (≈60s loop, seamless, pause on hover/focus) of
  §2.3 cards (paper variant) with stamps; every third card a
  second-degree stamp once names exist. Cards bob gently, alternate ±1.5°.
- The paper ground makes this feel like a magazine spread between two
  dark stages.

### 4.4 03 — Autolog — black, split (text left 4 cols, stage right 8)
- H2 **"Your camera roll already knows where you've been."** Line:
  **"Vouch finds the places in your photos and files them for you. Swipe
  to rate. Done."**
- Why it looks clean, not AI (research: Apple Photos Places/Memories,
  Retro's week strip): the motion is **literal** (the same photos move to
  where they belong), **deterministic** (same layout every time),
  **labelled with real names**. Avoid sparkles, glowing particles,
  network lines, random floating, "magic" shimmer.
- Scroll-scrubbed with GSAP ScrollTrigger + **GSAP Flip** (free):
  1. **Camera roll:** a 4×5 grid of ~20 square thumbnails (2px gaps) on a
     neutral-800 rounded panel, a small "November" header, like Photos.
     Include 3–4 non-place photos.
  2. **Found:** one thin hairline sweeps down once; place photos get a
     small glass map-pin chip; the rest dim to 30%.
  3. **Filed:** pinned photos Flip into 3–4 labelled stacks (§2.3 frames)
     with real place + city from `places.ts` and a count ("4 photos").
     60ms stagger, expo-out, rotation settling to 0. Grid collapses.
  4. **Rate:** the top stack becomes one card with glass **Loved · Liked
     · Meh**; a swipe right plays; the stamp lands "Loved". Holds.
- Reduced motion: end state only.
- **Photos: use placeholders from Zoe's computer** (she approved this):
  - Search `~/Pictures`, `~/Desktop`, `~/Documents/Media`,
    `~/Documents/Travel`, `~/Downloads` and the repo's `src/assets/**`
    for JPG/HEIC/PNG. (macOS may ask once for Desktop/Documents access;
    don't touch the Photos library database.)
  - Pick the **best 15–20 that fit the brand**: warm, natural light,
    real places (cafés, restaurants, bars, shops, parks, museums,
    streets, travel), film-like, varied colour, a few with friends.
    Plus **3–4 non-place photos** (a pet, a sky, a plain screenshot of
    nothing personal) for the "not picked" beat.
  - **Exclude**: documents, IDs, receipts, screenshots with names, numbers,
    messages or emails, anything private, blurry or dark shots, and
    identifiable strangers.
  - Group them into 3–4 real places (use the place names you can infer
    from folders/EXIF; otherwise reuse `places.ts` names and mark them
    for Zoe to correct). Convert HEIC → JPG, resize to 480px, strip
    EXIF/GPS, save to `src/assets/autolog/`.
  - Make a contact sheet (`references/autolog-picks.png`) and list the
    source paths in your summary so Zoe can approve before deploy.

### 4.5 04 — Rex — green, centred
- Label "04 — Rex". H2 **"Your best-informed friend."** Line: **"Rex
  learns what you actually like. Text him like a friend, or ask in the
  app."**
- **Focal object, two parts side by side (desktop), stacked (mobile):**
  1. **Text Rex (iMessage), copied from Partiful's hero composition**
     (partiful.com, first screen: a tall rounded photo with chat bubbles
     overlapping its left edge, small round avatars beside the bubbles,
     and a typing bubble with an avatar at the bottom right). Build it the
     same way, with iMessage styling:
     - **The photo:** one tall rounded restaurant photo (20px radius,
       ~4:5, 420–480px wide desktop). **Find it on Zoe's computer**: look
       through `~/Downloads` (including older files deep in the folder),
       `~/Pictures`, `~/Desktop`, `~/Documents/Media`, `~/Documents/Travel`.
       Pick the best warm, atmospheric restaurant interior or table shot
       (candlelight, people at a table, food and drinks), no identifiable
       strangers' faces up close, no screenshots. Resize to 1200px, strip
       EXIF/GPS, save as `src/assets/body/rex-restaurant.jpg`, and list the
       source path in your summary for Zoe to approve.
     - **The bubbles, true iMessage look:** outgoing = iMessage blue
       (`#0B84FE`, white text, right-aligned, tail bottom-right); incoming
       from Rex = white bubble (neutral-0, near-black text, tail
       bottom-left) with Rex's dinosaur avatar (28px circle) beside it.
       SF-style system font **inside the bubbles only** (so they read as
       real iMessage), 15–16px, 18px radius, subtle shadow so they lift off
       the photo. Bubbles overlap the photo's left and right edges like
       Partiful's.
     - **The thread** (pops in one bubble at a time, spring scale 0.85 → 1
       + fade, ~700ms apart, with iMessage typing dots in a white bubble
       before each Rex reply):
       - You (blue): "where should we go tonight? 4 of us, west village"
       - Rex (white): "Via Carota. Maya and 2 friends loved it."
       - Rex (white): "87% match to you. Want 8:15?"
       - You (blue): "yes"
       - Rex (white): "Booked on Resy. Added to your calendar." with a
         small "Delivered" under the last blue bubble before it.
       Holds for 3s, then clears and replays while in view. Reduced
       motion: the full thread, static.
     - The 87% is the app's match % (Zoe asked for it here); keep it on
       this one message only.
  2. **Rex's dock:** a wide Liquid Glass dock holding the **live
     integrations only**, Rex (the green dinosaur) in the centre slot,
     slightly larger: **Resy · OpenTable · iMessage · Rex · Gmail ·
     Google Calendar · Photos**. Every ~3s (and on hover, tap or arrow
     keys) one icon magnifies and a glass notification rises above it:

     | Icon | Notification (Rex's voice) |
     | --- | --- |
     | Resy | "Booked. Via Carota, Friday 8:15, 4 people." |
     | OpenTable | "Got you a table at Lilia, 7:30." |
     | iMessage | "Text me anytime: where should we go tonight?" |
     | Gmail | "Saw your Carbone confirmation. It's in your plans." (Zoe to confirm how Gmail is used) |
     | Google Calendar | "You're free Thursday. Dinner with Dani?" |
     | Photos | "Logged 3 new places from last weekend." |

  Notifications stack (max 2), then fade; pause on hover; each icon is a
  button with an aria-label.
- One quiet line under: **"Coming soon: decide as a group."**
- Ambient: a soft green-700 glow and a blurred real photo behind the dock
  so the glass refracts.
- **Icons:** official app icons from each brand's press/brand kit, used
  per their guidelines; never redrawn or generated. Rex's dinosaur from
  the app's assets.
- Delete: feature rows, "More Rex can do" tiles, the ledger, paragraph
  copy. Don't show Uber, DoorDash, Weather or Maps as integrations.
- When real Rex screenshots (R1–R3) exist, one can replace the iMessage
  phone on alternate loops ("in the app").

### 4.6 05 — Your network + CTA — paper, centred
- H2 **"Have you vouched for it yet?"** Line: **"See where your friends
  go, and where their friends go too."**
- Focal object: 5–7 §2.3 photo cards (paper variant) arranged as a loose
  network around a small "You" circle: first-degree cards with "MAYA ·
  Went here"; two outer cards with "JULES · Loved · via Maya". Thin
  hairlines (green-900 at 20%) draw in You → Maya → Jules as the section
  enters; tiny small-caps labels on lines: "Friend", "Friend of a
  friend". Pointer nudges cards by depth. No glowing nodes or particles.
- CTA: solid green-900 pill **"Download Vouch"**, centred under it.

### 4.7 Footer — black
- One row: logo + "Vouch" · How it works · Rex · **For businesses** ·
  Privacy · Terms · socials · explore@get-vouch.com. Second row: "Your
  friends know best." · "© 2026 Log Social, LLC". Optional official
  "Download on the App Store" badge.

## 5. Copy deck (put in copy.md)
| Slot | Copy |
| --- | --- |
| Nav CTA / every CTA | Download Vouch |
| Hero H1 | The places your people swear by. |
| Hero sub | See where your friends go. Let Rex plan the rest. |
| Hero statement | Vouch shows you where the people you trust actually go, and what they thought. |
| 01 H2 / line | Better than five stars. / Not strangers' reviews. Your friends' places, and what they really thought. |
| 02 H2 | Your friends' favorite [café] in [New York]. |
| 03 H2 / line | Your camera roll already knows where you've been. / Vouch finds the places in your photos and files them for you. Swipe to rate. Done. |
| 04 H2 / line | Your best-informed friend. / Rex learns what you actually like. Text him like a friend, or ask in the app. |
| 04 footnote | Coming soon: decide as a group. |
| 05 H2 / line | Have you vouched for it yet? / See where your friends go, and where their friends go too. |
| Footer | Your friends know best. |

Rules: no "problem", "AI", "agent", "taste graph", "curated"; sentence
case; no exclamation points. Delete everywhere: "Request an invite",
"Already have a code? Download on the App Store.", "Vouch is invite-only
while we grow city by city."

## 6. Motion budget
Above the fold: card fan + flip. Body, one main interaction each: review →
vouch (01), marquee + rolling words (02), autolog Flip (03), iMessage
thread + dock (04), network line draw (05). Global: glass pointer
highlight and press squish on controls, slow grain drift. Everything
pauses off-screen and has a reduced-motion end state.

## 7. Needs from Zoe
1. Rex's dinosaur as a transparent PNG/SVG.
2. Official app icons: Resy, OpenTable, iMessage, Gmail, Google Calendar,
   Photos → `public/integrations/`.
3. How Rex uses Gmail (for the notification copy).
4. Real member first names + dates for stamps, incl. 2–3 friend-of-a-friend
   pairs, with permission.
5. Approve the autolog placeholder photos and the Rex restaurant photo
   Claude picks from her computer (§4.4, §4.5).
6. Confirm the app downloads without an invite code.
7. Still open: dark-mode app screenshots (A1–A3, R1–R3), Georgia Pro
   fonts.

## 8. Done means
- Grounds follow §1.2 exactly; every section has a bright focal object,
  ambient light, spotlight and grain per §1.3; nothing reads as flat.
- Liquid Glass only on controls (§2.2); photo frames use the frosted
  material (§2.3); no white borders.
- Nav has no "For businesses"; footer does. Every CTA "Download Vouch";
  `grep -ri "already have a code\|request an invite\|invite-only" src`
  returns nothing.
- Autolog replaces Cities; Cities deleted. Rex ≤ 25 words of copy; dock
  works with mouse, touch, keyboard.
- `/lab/grounds` comparison delivered for Zoe's choice.
- Reduced motion, reduced transparency and increased contrast all
  checked. Screenshots + short recording at 375, 1280, 1920.
  Lighthouse > 90.

## 9. Order of work (one session each)
1. §0.3–0.4 (nav, CTAs, delete code lines) + §5 copy + update CLAUDE.md,
   notes, copy.md.
2. §1 grounds + §1.3 depth recipe + `/lab/grounds` comparison (stop for
   Zoe's choice).
3. §2.2 glass controls + §2.3 photo card + §2.4 stamp (`/lab/card`), then
   swap into hero, 01 and 02.
4. §4.4 autolog: pick photos from Zoe's computer, contact sheet,
   `/lab/autolog`, then replace Cities.
5. §4.5 Rex: iMessage thread + dock (`/lab/rex`), then replace the section.
6. §4.6 network + CTA (`/lab/network`) + §4.7 footer + §3 audit + §8 checks.
