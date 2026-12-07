# Vouch website — round 3 (Dec 6, 2026, evening)

Zoe's review of the dark build. Builds on `redesign-fixes.md`; where they
conflict, **this file wins**. Update CLAUDE.md, design-notes.md and copy.md
to match in step 1.

Use the `frontend-design` skill for every step. Build each interaction in
§4 as its own small prototype first (a `/lab/<name>` page, not linked from
the site), screenshot or screen-record it, then move it into the page.

---

## 0. Zoe's direct feedback (non-negotiable)

1. **One black, not two.** Today the hero, Rex and footer use neutral-950
   (`#0C0D0E`, blue-ish) and the other sections neutral-900 (`#161816`),
   which makes visible seams. Use **one page background everywhere**:
   neutral-900 `#161816` (warm). Sections are separated only by the green
   bands, photos and space, never by a second black. Remove neutral-950
   from every section background (HeroStory, RexSection, Footer); keep it
   only inside PhoneFrame bezels. The waitlist backdrop can stay a scrim.
2. **Every pill is real liquid glass** (nav pill, nav CTA, city selector,
   chips on photos, "Request an invite" buttons on photos/green, carousel
   arrows). Today they're solid white or flat dark. See §2.
3. **Remove the little photo chip** in the middle of the hero statement
   ("Vouch shows you where [photo] the people you trust…"). The statement
   is text only.
4. **"Where your friends actually go" scrolls itself**: an infinite,
   slow, looping marquee of print cards. No manual scrolling, no arrows.
   See §4.3.
5. **Still looks AI-generated.** Places, Partiful and Retro feel alive
   because several things move on screen at once and ideas are shown as
   objects (a card that flips, bubbles that pop in, words that roll, a deck
   that fans). Add the interactions in §4.

## 1. What else is off in the current build (audit from the recording)

| Problem | Fix |
| --- | --- |
| Two blacks with hard seams between sections | §0.1 |
| Headings are small and sit top-left of big empty dark areas (Problem, Vouched, Cities) | Center section headers; H2 at the §2.4 scale of redesign-fixes; tighten `padding-block` to `clamp(72px, 9vw, 144px)` |
| Problem section shows a cropped orange image strip and lots of empty space | Rebuild as the chat interaction (§4.2) |
| Rex "More Rex can do" tiles are flat dark boxes with outlines (looks templated) | Glass tiles over a green gradient with a soft photo blur behind (§2), each with a tiny live demo (§4.5) |
| Cities: a row of white/grey chips + one photo, feels like a form | Glass segmented control with a gliding glass indicator + photo crossfade (§4.6) |
| Final CTA: two lonely print cards on the far left/right | Photo burst (§4.7) |
| Footer: left-aligned and sparse, big empty right side | One row across the container, centered composition (redesign-fixes §4.8) |
| No real product shown anywhere yet | Still the biggest tell. Unhide the three-up and Rex rows the moment Zoe adds the dark-mode screenshots (redesign-fixes §7b). |
| Nav pill is a solid dark bar | Liquid glass (§2) with a gliding hover indicator (§4.8) |

## 2. Liquid glass, done properly

Apple doesn't ship Liquid Glass for the web, so it has to be rebuilt. What
makes it read as Apple and not "artificial": the content behind **bends**
(refraction), the edge catches light (a specular rim brightest at the
top), it's slightly magnified at the edges, and it reacts to touch
(squishes when pressed, highlight follows the pointer).

Build it in three layers. Layer 1 + 2 everywhere; layer 3 where supported.

**Layer 1 — material (all browsers)**
```css
.lg {
  --lg-tint: color-mix(in srgb, var(--color-neutral-50) 8%, transparent);
  background: var(--lg-tint);
  backdrop-filter: blur(14px) saturate(180%) brightness(1.08);
  -webkit-backdrop-filter: blur(14px) saturate(180%) brightness(1.08);
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--color-neutral-50) 18%, transparent);
  box-shadow:
    inset 0 1px 0 color-mix(in srgb, var(--color-neutral-50) 35%, transparent),   /* top rim */
    inset 0 -1px 0 color-mix(in srgb, var(--color-neutral-50) 8%, transparent),   /* bottom rim */
    inset 0 0 12px color-mix(in srgb, var(--color-neutral-50) 6%, transparent),   /* inner glow */
    0 8px 24px color-mix(in srgb, black 35%, transparent);                        /* lift */
}
```
Plus a `::before` specular highlight: a radial gradient (white 25% → 0)
in the top-left third, and a `::after` thin gradient border
(mask-composite trick) brighter at top-left, darker bottom-right.

**Layer 2 — behaviour (all browsers)**
- Pointer-follow highlight: on `pointermove`, set `--x/--y` and move the
  `::before` radial gradient there (throttled with rAF).
- Press squish: `:active { transform: scale(.96, .94); }` with a spring
  ease out (`cubic-bezier(.34,1.56,.64,1)`, 300ms).
- On light/photo backgrounds the tint flips to dark
  (`color-mix(neutral-900 35%)`) so text stays readable; text on glass is
  neutral-50 with a 1px text-shadow at 30% black for contrast.

**Layer 3 — refraction (progressive enhancement)**
- Chromium supports an SVG filter inside `backdrop-filter`: an
  `feDisplacementMap` driven by a displacement map generated for the pill's
  shape (rounded-rect edge map, stronger displacement near the edges so the
  rim magnifies). Gate it with `@supports` + a JS check; Safari/Firefox get
  layers 1–2.
- Alternative to evaluate (one afternoon, then decide): liquidglass.dev
  (claims real refraction in Chrome, Safari and Firefox via one script,
  keeps native controls underneath) or the MIT `jpoindexter/liquid-glass-web`
  approach (displaces the element's own pixels, cross-browser). If used,
  **vendor the code into the repo** (no third-party script tag), check the
  licence, and measure Lighthouse before/after.
- References to read before building: kube.io/blog/liquid-glass-css-svg
  (physics + displacement maps), webtricks.dev/blog/liquid-glass-css (the
  five layers), johntd.com/blog/refraction-with-feDisplacementMap.

**Rules**
- Glass only over something with detail behind it (photos, print cards,
  the green gradient). Over flat neutral-900 use a solid neutral-800 pill
  instead; glass there is invisible.
- Never animate blur radius. Max two stacked glass layers. Limit the
  number of refracting elements on screen to ~6 for performance.

## 3. What makes Places, Partiful and Retro feel alive

| Site | Interactions on screen | Vouch version |
| --- | --- | --- |
| **Places** | Rolling words in dashed slots ("Curate your **seafood** + **architecture** trip in **Barcelona**"), a city list where the italic city swaps the photo, curator names handwritten over photos, cards that drift | §4.3 rolling headline, §4.6 cities |
| **Partiful** | Chat bubbles popping in with a typing "•••" bubble; a 3D fanned deck of invite cards; phones in alternating rows; a photo burst exploding around "Get the app"; a reviews carousel | §4.2 chat, §4.5 Rex, §4.7 burst |
| **Retro** | A strip of the week's photos that collapses into one printed card, which tilts and flips in 3D as you scroll; almost no copy | §4.1 hero card flip, §4.3 marquee cards |

Common thread: several small, real objects moving at once, each motion
explains the product (no decorative motion), soft springy physics, and
nothing waits on a click to look alive.

## 4. Interactions to build, section by section

Motion stack: GSAP + ScrollTrigger (free) for scroll-linked choreography,
plain CSS for loops (marquee, typing dots), no other libraries. Every
interaction: spring/expo easing, transforms and opacity only, 60fps,
`prefers-reduced-motion` shows the final state.

### 4.1 Hero (Retro)
- Keep the deal-in of print cards and the scatter.
- Statement is text only (no photo chip). Words reveal as you scroll.
- New: when the cards gather into the pile, the top card **lifts and flips
  in 3D** (rotateY 180°, perspective 1200px) to show its back: the place
  name, the member's first name in neutral-900, "vouched Dec 4" (from
  `places.ts`). Then the pile scrolls away into §4.2.
- Idle: cards in the pile breathe ±0.5° rotation every few seconds.

### 4.2 Problem → answer (Partiful chat)
- Centered H2 "Where should we go?" over a tall rounded photo (repo photo
  until Zoe's P1 arrives).
- As it enters view, bubbles pop in one at a time over the photo (spring
  scale from 0.8 + fade, 500ms apart): "where should we go friday" →
  "idk anywhere is fine" → "ok not there tho" → a typing "•••" bubble
  (CSS dot loop) → **a Vouch print card slides up as the reply**: "Matcha
  House · Maya swears by it", with a glass pill "● Vouched · Maya + 2
  others". The problem and the answer in one moment.
- Bubbles are liquid glass (§2) over the photo. Loops every ~12s while in
  view; stops when off-screen.

### 4.3 "Where your friends actually go." (Places rolling words + infinite marquee)
- Headline with rolling words in glass slots, Places-style: "Your friends'
  favorite **[café]** in **[New York]**". The words roll (vertical slot
  animation, 2.5s per step) through the real pairs from `places.ts`:
  café/New York, shopping/New York, nails/San Francisco, dinner/Seattle,
  hike/Los Angeles, museum/Mexico City, park/Paris, nightlife/Prague.
- Below: **infinite marquee** of print cards, moving left slowly (one full
  loop ≈ 60s), seamless (render the list twice, translate -50%). Pause on
  hover/focus. Cards alternate a tiny tilt (±1.5°) and a gentle vertical
  bob so the row feels hand-placed. The card whose place matches the
  rolling headline gets a soft glow as it passes.
- Hover a card: it lifts (translateY -8px, scale 1.03) and its back slides
  out a strip with the member's words.
- Mobile: same marquee, smaller cards; tap pauses.
- Reduced motion: static row, scrollable by hand.

### 4.4 Three-up (when screenshots exist)
- Tiles rise in with a 120ms stagger. Inside each tile the phone
  screenshot scrolls slowly within its frame (like a live screen), paused
  off-screen.

### 4.5 Rex (Partiful rows + iOS notifications)
- Each row: as it enters, **glass iOS-style notifications slide down over
  the top of the phone** and stack (spring), showing what Rex did: "A
  table just opened at Via Carota · 8:15 tonight", "Lilia drops at 9. I'll
  remind you at 8:55", "Saturday in Madrid: 6 stops, all walkable".
- The four "More Rex can do" tiles are glass over the green gradient, each
  with a tiny loop: calendar tile highlights a free night, weather tile
  shows rain drops on glass, text-the-group tile shows a message sending
  with a whoosh, reminder tile shows a bell nudge. Subtle, 2–3s loops,
  only while visible.

### 4.6 Cities (Places + Apple segmented control)
- A glass segmented control (Apple style) with a **gliding glass
  indicator** that stretches as it moves between cities. Auto-advances
  every 4s; pauses on hover.
- The photo crossfades with a slight Ken Burns zoom; a print card for that
  city's place peeks from the photo's corner.
- Alternative layout to try in `/lab`: Places' vertical city list (one
  italic selected city) beside the photo. Zoe picks.

### 4.7 Final CTA (Partiful burst)
- As the green CTA enters, 10–12 print cards burst outward from behind the
  headline into a loose ring (staggered spring, random rotation ±12°),
  then drift slowly. Pointer movement pushes the nearest cards away a few
  pixels (parallax by depth).
- The CTA button is liquid glass over the green with the pointer-follow
  highlight.

### 4.8 Global micro-interactions
- Nav: glass pill; a glass hover indicator glides between links and
  stretches with speed (liquidglass.dev-style navbar).
- Buttons squish on press (§2 layer 2). Links underline grows from left.
- Page grain: very slow drift (CSS, 20s loop) so the dark background isn't
  dead.
- Nothing else moves. Each section has at most one main interaction plus
  the global ones.

## 5. How to prompt Claude Code for engaging interactions

From Anthropic's frontend-aesthetics guidance (Claude Cookbook, "Prompting
for frontend aesthetics", and the frontend-design skill): Claude defaults
to safe, generic output unless you (1) direct each design dimension
separately (motion, type, colour, backgrounds), (2) name concrete
references, and (3) call out its defaults explicitly. For motion in
particular, it does much better with one well-specified interaction at a
time than with "make it more engaging".

For each interaction, give Claude a **motion spec**:
- **Reference**: which site and which moment ("Partiful hero: bubbles pop
  in, then a typing bubble").
- **What it explains**: why it exists ("shows the group-chat problem being
  answered by a vouch").
- **Trigger**: load / enters viewport at 30% / scroll-scrubbed / hover /
  loop.
- **Choreography**: the beats in order, with durations and stagger.
- **Physics**: easing (spring, overshoot, expo-out), distances, rotation.
- **End state + idle state**: what it rests on, what keeps breathing.
- **Constraints**: transforms/opacity only, 60fps, pause off-screen,
  reduced-motion fallback, mobile behaviour.
- **Proof**: build it on `/lab/<name>` first, record it, compare to the
  reference, iterate before integrating.
- **Defaults to avoid**: fade-up-on-scroll for everything, uniform
  stagger, linear easing, hover-scale on every card, decorative motion
  with no meaning.

## 6. Done means
- One background colour across the page; no seams.
- Every pill is liquid glass (layers 1–2 everywhere, refraction where
  supported); text on glass ≥ 4.5:1.
- No photo chip in the hero statement.
- Marquee loops seamlessly, pauses on hover, static under reduced motion.
- §4 interactions built, each recorded on `/lab` first, then integrated.
- Lighthouse performance > 90 with the glass and motion on (test on a
  throttled mid-range mobile profile).
- Screenshots + a short screen recording at 375, 1280 and 1920.

## 7. Order of work (one session each)
1. §0.1 one black + §0.3 remove photo chip + update CLAUDE.md, notes, copy.
2. §2 liquid glass component (`/lab/glass`), then apply to every pill.
3. §4.3 rolling headline + infinite marquee.
4. §4.2 chat → answer + §4.1 card flip.
5. §4.5 Rex notifications and tiles + §4.6 cities.
6. §4.7 burst + §4.8 micro-interactions + §1 remaining audit + §6 checks.
