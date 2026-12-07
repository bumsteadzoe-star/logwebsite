# Vouch website — round 5 (Dec 7, 2026)

Zoe's edits after round 4. **This file wins over all earlier rounds.**
Update CLAUDE.md (put this file first in "Sources of truth"),
design-notes.md and copy.md to match in step 1. Keep: the frontend-design
skill, `/lab/<name>` prototypes recorded before integrating, real photos
only, `src/data/places.ts`, reduced-motion end states.

---

## 1. New page order

**Hero → Autolog → Rex (integrations + iMessage) → Network map → "Have you
vouched for it yet?" (closing) → Footer**

| Section | Ground | Change |
| --- | --- | --- |
| Hero | green | unchanged |
| Autolog | black | now the first section after the hero |
| Rex | green | integrations get the real logos (§3) |
| Network map | black | **new** (§4) |
| Closing | paper | unchanged, minus anything the map now covers (§5) |
| Footer | black | unchanged |

## 2. Removals
1. **Delete the "Better than five stars" section** (review vs. vouch / any
   "Your friends" section 01) and its component.
2. **Delete the "Your friends' favorite [café] in [New York]" section**
   (the rolling-words headline + infinite print-card marquee) and its
   component. Keep `places.ts` (the map and closing use it).
3. **Remove every line separator between sections**: hairline rules, folio
   rules ("01 —" labels on a line), `border-top`/`border-bottom` on
   sections, `<hr>`s. Sections are separated only by their ground colour,
   the 40px rounded top corners and space. Remove the numbered folios too,
   since the numbering no longer matches.
4. Remove dead CSS, assets and copy for the deleted sections; update the
   nav anchors ("How it works" → `#autolog`, "Rex" → `#rex`).

## 3. Rex: real integration logos
Files are in `public/integrations/` (also in Zoe's
`~/Downloads/vouch-integration-logos/`):

| Integration | Full-colour app icon | Monochrome (optional) |
| --- | --- | --- |
| Resy | `resy.png` | — |
| OpenTable | `opentable.png` | — |
| iMessage | `imessage.png` / `imessage.svg` | `imessage-mono.svg` |
| Gmail | `gmail.png` | `gmail-mono.svg` |
| Google Calendar | `google-calendar.png` | `googlecalendar-mono.svg` |
| Google Photos | `google-photos.png` | `googlephotos-mono.svg` |

- The PNGs are the official 1024px App Store icons (square). Show them
  with the iOS app-icon mask: `border-radius: 22.37%` (or an SVG squircle
  `clip-path`), 48–56px in the dock, with a 1px inner hairline at
  neutral-50 10% so they sit cleanly on glass.
- Use them unmodified (no recolouring, cropping or redrawing), per each
  brand's guidelines. Use the full-colour set in the dock; the monochrome
  SVGs are only for small inline mentions if needed (neutral-50, 16–20px).
- Keep the round-4 structure: label "Works with", Rex (his real icon,
  `public/brand/rex.*`) larger in the centre with a soft glow, the six
  integration icons around/beside him, thin hairlines connecting each icon
  to Rex, each labelled with its app name, and the notification that rises
  when an icon is active. Integrations shown: **Resy, OpenTable, iMessage,
  Gmail, Google Calendar, Google Photos** (in that order, Rex centred).
- iMessage thread (Partiful-hero composition, blue/white bubbles, restaurant
  photo, "87% match to you") stays as specified in round 4 §4.5.

## 4. New: Network map ("your friends have been everywhere")

### 4.1 What it must say
You can see places all over the world, but only ones your friends, or
their friends, vouched for. Knowledge you'd never have from strangers'
reviews.

### 4.2 Research and the decision
| Approach | Who uses it | Verdict |
| --- | --- | --- |
| Force-directed network graph (nodes + springy lines) | CRM/"knowledge graph" tools | **No.** Turns into a hairball, reads as tech/AI, carries no place information, illegible on phones. Research on end-user social visualisation (Viégas & Donath, MIT) recommends going "beyond the graph" to cartographic views. |
| 3D WebGL globe with arcs | GitHub homepage (2020), Stripe | **No.** Beautiful but overused by SaaS, heavy (GitHub needed 4 quality tiers to keep 60fps), hides half the world, feels corporate, not editorial. Take only two ideas from it: a **dot-matrix land map with no textures**, and **arcs that mean something real** (GitHub's were real pull requests; ours are real vouches). |
| Map with friends on it | Snap Map (friends' avatars on a map, layered views), Beli ("see where your friends are eating" on a map), Polarsteps (routes drawn across a map) | **Yes, as the base.** People instantly understand "my friends, on a map". Snap's lesson: show layers one at a time rather than crowding the map. |
| Degrees as a toggle, not a graph | Snap Map layers; LinkedIn's 1st/2nd degree | **Yes.** A two-state glass toggle "Your friends / Their friends" makes the extended network legible in one tap. |

**Decision:** a **flat, dotted world map** in the brand palette, with arcs
from You to your friends' places, a toggle that reveals your friends'
friends' places, and glass photo cards that pop from the pins.

### 4.3 Spec
- **Ground:** black (neutral-900 + grain + spotlight). Section `id="network"`.
- **Header (centred):** H2 **"Your friends have been everywhere."** Line:
  **"See the places your friends, and their friends, vouch for. Never
  strangers."**
- **The map:** an **Equal Earth** projection rendered as a static SVG of
  ~3–4k small dots (land only), generated at build time with `d3-geo` +
  `world-atlas` (110m) into `src/assets/network/world-dots.svg` (no
  runtime map library, no tiles, no WebGL). Dots neutral-700 at 2px,
  spacing ~7px; the map fills the container width (1440 max), height
  ~55% of width. Crop Antarctica.
- **Pins:**
  - **You:** a small glass circle in New York with Zoe's-style generic
    avatar (or "You" in small caps), pulsing once on enter.
  - **Your friends (1st degree):** glass avatar pins (28px) in their
    cities. Real first names/photos only when Zoe supplies them;
    otherwise neutral glass dots labelled "Friend".
  - **Places:** small warm photo dots (12px circles cropped from the real
    `places.ts` photos) at each place: New York (Matcha House, Normal NYC),
    San Francisco (Zorina Nail Studio), Seattle (Toulouse Petite), Los
    Angeles (Santa Paula Punch Bowls), Mexico City (Museo Anahuacalli),
    Paris (Jardin du Luxembourg), Prague (Vzorkovna Club).
- **Arcs:** SVG quadratic curves, 1.25px, green-300 for You → friend →
  their places; neutral-50 at 35% and dashed for friend → friend-of-friend
  places. They **draw in** with `stroke-dashoffset` (GSAP), 120ms
  stagger, expo-out. No glowing particles, no moving dots along arcs.
- **The toggle:** a Liquid Glass segmented control under the header:
  **"Your friends" | "Their friends"**, with the gliding glass indicator.
  - "Your friends" (default): You, 1st-degree pins, their places, green
    arcs.
  - "Their friends": adds the friend-of-friend layer (pins + dashed arcs +
    their places), and the 1st-degree layer dims slightly so the new
    reach reads instantly. Auto-switches once ~4s after the section
    enters, then waits for the user.
- **Interaction:** hover/tap a place dot → a glass photo card (round 4
  §2.3, ~220px) pops above it: photo, place, city, and the app stamp
  ("MAYA · Went here" or "JULES · Loved · via Maya" once real names
  exist; "Vouched" until then). One card open at a time; Esc/blur closes;
  pins are buttons with aria-labels; arrow keys move between places.
- **Caption under the map (small caps, neutral-400):** "Every pin is a
  real place a friend vouched for." Only add a count ("places in N
  cities") if it comes from Vouch Admin.
- **Mobile:** the map scales to the viewport width and can be panned
  horizontally (scroll-snap to Americas / Europe), pins stay ≥ 32px tap
  targets; the toggle sits above the map; cards open as a bottom glass
  sheet.
- **Reduced motion:** both layers shown, arcs static, no pulse.
- **Performance:** single static SVG + ≤ 30 interactive elements; no
  `backdrop-filter` on the dots, only on the toggle and the open card.
  Lighthouse stays > 90.
- **Honesty:** this is an illustration of how the network works, built
  from real places. Don't invent names, counts or quotes.

### 4.4 Build steps
1. Script `scripts/build-world-dots.mjs` (d3-geo, topojson-client,
   world-atlas as devDependencies) → `src/assets/network/world-dots.svg`.
2. `src/data/network.ts`: you, friends, friends-of-friends, and which
   `places.ts` entries each vouched (lat/lng per place).
3. `/lab/network` prototype: map, arcs, toggle, cards. Record a short
   clip at 1280 and 375 and compare against this spec before integrating.

## 5. Closing: "Have you vouched for it yet?"
- Goes straight after the map. Keep the current headline, line and solid
  green-900 "Download Vouch" button on paper.
- Remove anything the map now does (the You → Maya → Jules network lines,
  the "You" circle, "Friend / Friend of a friend" labels). If photo cards
  stay, keep at most 3–4 glass-framed cards with stamps around the
  headline, without text on the cards (per Zoe's earlier note), and make
  sure nothing overlaps the headline at any width.

## 6. Copy (update copy.md)
| Slot | Copy |
| --- | --- |
| Network H2 | Your friends have been everywhere. |
| Network line | See the places your friends, and their friends, vouch for. Never strangers. |
| Toggle | Your friends · Their friends |
| Map caption | Every pin is a real place a friend vouched for. |
| Rex label | Works with |
Delete the copy for the removed sections ("Better than five stars", "Not
strangers' reviews…", "Your friends' favorite [café] in [New York]").

## 7. Needs from Zoe
- Real first names (and optional photos) for 3–4 friends and 3–4
  friends-of-friends, and which of the 8 places each vouched, with
  permission. Until then pins say "Friend" and stamps say "Vouched".

## 8. Done means
- Order is Hero → Autolog → Rex → Network map → Closing → Footer; the two
  sections are gone; `grep -ri "five stars\|favorite \[" src` finds nothing.
- No separators anywhere between sections.
- Rex dock shows the six real icons with iOS masks and labels, Rex centred.
- Map works with mouse, touch and keyboard; toggle switches layers; cards
  pop; reduced motion shows everything static.
- Screenshots + a short recording at 375, 1280, 1920. Lighthouse > 90.

## 9. Order of work (one session each)
1. §2 removals + §1 order + separators + nav anchors + docs/copy updates.
2. §3 Rex logos.
3. §4 network map (`/lab/network` first), then integrate.
4. §5 closing cleanup + §8 checks.
