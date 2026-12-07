# Design notes

Running log of directional decisions and rejected approaches. Claude reads this at the
start of a session. Append here when something is decided or ruled out — the point is to
stop re-litigating settled questions and re-trying things that already failed.

Format: date, what, why.

---

## Locked decisions

**[date] — Palette locked**
Text #140E18, bg #F5F3EC, primary #172D06, secondary #4A7226, accent #5A5F50.
Sourced from Realtime Colors system.

**[date] — Type pairing locked**
Playfair Display (display, restrained use) + Inter (body/UI).

**[date] — Aesthetic direction: modern liquid glass**
Layered translucent surfaces with specular edges and saturated backdrop blur, floated
over a varied background layer. Not flat frosted cards.

**2026-07-29 — Site structure locked**
Three surfaces: main marketing page, a partnerships page (businesses + university
requests), and a waitlist popup (not a full page — a modal/overlay triggered from CTAs
across the site).

**2026-07-29 — Reference roles locked**
Offseason (references 2 & 3) is the design/material reference — typographic voice,
spacing, restraint. Log's existing site (reference 1) is content/positioning reference
only — not design. Do not carry over Log's existing visual treatment.

**2026-07-30 — Background changed to white**
`--color-bg` changed from cream (#F5F3EC) to white (#FFFFFF). Cream + serif is one of
the three clichéd "AI-generated design" defaults right now — combined with heavy travel
photography it read as a warm lifestyle/travel brochure rather than an everyday utility
app. White is more neutral/utilitarian and closer to Offseason's actual system.

**2026-07-30 — Positioning: everyday app, not trips app**
Log should read as a daily-use recommendation app (restaurants, coffee, local spots),
with travel as one use case among many — not a travel-planning app. Copy and imagery
were rebalanced accordingly (see below).

**2026-07-30 — Signature moment: "scattered → one feed"**
Sourced from the "What we're building" pitch deck slide (their own tagline: "Personal
Models for real-world experiences"). The real product mechanism — scattered inputs
(texts, Notes app, saved posts, voice memos, group chats) consolidating into one feed
with match %, friend-attributed tips, and category tags — is the site's signature
visual, replacing a generic 3-icon feature grid or a decorative hero photo. Built as a
"chaos" (flat `.surface-paper` fragments, rotated) vs. "clarity" (`.glass` card floating
on `.stage-dark`) pairing — this pairing is also the recurring visual grammar reused in
the hero (small "with Log" card on a dark stage instead of a photo).

**2026-07-30 — Photography de-emphasized, then reinstated (see below)**
First pass dropped photography almost entirely because src/assets/photos (the original
set) was almost all travel/vacation content and fought the "everyday app" positioning.
Reversed the same day once a second, richer photo set arrived — see next entry. Kept
for history; src/assets/photos is now unused in favor of src/assets/photos2.

**2026-07-30 — Photography reinstated as the primary color source (photos2)**
User feedback: wanted photos back as "the majority pop of color," with green as accent
only, and said it needs to "feel human and real." A second photo set
(src/assets/photos2) was provided — food (tacos, risotto, sandwiches, coffee/pastries),
markets (Pike Place, farmers market, Paris bouquinistes), culture (cathedral, Duomo,
Monet, Frida Kahlo house, Palais Royal), shops (records, boutique), and city skylines
(NYC, SF, Madrid). This set reads as "real-world experiences to seek out" rather than
vacation snapshots, so it supports the everyday-app positioning instead of fighting it.
Now used in: hero (two-photo offset collage + glass rec card), a problem-section
accent, the how-it-works "with Log" card backdrop, a reinstated 8-photo "example log
entries" gallery, a who's-it-for accent, the final CTA background, and both
partnerships segments.

**2026-07-30 — Brand book adopted (log_brand.pdf)**
Palette renamed/reconciled to the brand book's actual terms: Ink (#172D06) is both text
and primary-surface color (there is no separate near-black text color — the earlier
CLAUDE.md draft's #140E18 is dropped), Bone (#F5F3EC) is "type on ink" and kept as its
own token even though the page background stays white per explicit override, Moss
(#4A7226) is the only link color, Stone (#5A5F50) is secondary/metadata text. Added the
three support tints: Sage (chips/tags), Sand (cards/borders — used for the "scattered"
fragment cards), Mist (recommended fills, not yet used). Wordmark is now set in DM Serif
Text, lowercase "log", self-hosted — brand book rule: "DM Serif Text is the wordmark
only. Never set UI or body text in it." Playfair headings set to weight 500 (font-medium)
per the brand book's explicit "Playfair Display · 500" spec, not the default 400.

**2026-07-30 — Glass usage narrowed, still the defining material**
Liquid glass stays the signature device but appears in fewer places, always over a
photo or dark surface (never flat white) per CLAUDE.md's own rule: the rec card (hero,
solution section, how-it-works), the waitlist modal, and CTA buttons. Radius scale
tightened (sm 10px → lg 20px, down from 14–40px) to read editorial.

**2026-07-30 — Offseason reference confirmed via fetch, not just screenshots**
Fetched offseasonwellness.com directly. Confirmed: minimal nav (logo/Partners/Careers/
Share), hero has lifestyle photos flanking the headline (not full-bleed, not absent),
feature sections use app-interface screenshots, partner logos in a flat unbordered
grid, black/white palette with color reserved for photography, bold+italic mixed
typography, generous whitespace, no visible motion documented. Informed the hero's
two-photo-flanking-text layout (since superseded — see below).

**2026-07-30 — Nav: capital "Log" wordmark, no border, CTA cluster right-aligned**
User override of the brand book's lowercase "log" — wordmark is now "Log" (still DM
Serif Text, still wordmark-only). Nav has no border/backdrop-blur/tint at all — solid
`bg-bg` so it's visually seamless with the page ("blend into the background," not just a
lighter line). Home/Partnerships/Get Early Access are one right-aligned flex group, not
spread across the bar via justify-between on three separate children.

**2026-07-30 — CTA copy: "Get Early Access" everywhere, glass-style buttons**
Renamed every "Join the Waitlist" button label site-wide (nav, hero, final CTA, waitlist
modal submit) to "Get Early Access." The modal's own headline ("Join the beta.") wasn't
part of that rename and is intentionally unchanged. CTA buttons are `.glass-pill` instead
of solid `bg-primary` everywhere except the waitlist modal's internal submit button,
which stays solid — a glass button on top of the modal's own glass card would blur the
one action that matters there; flagged this judgment call to the user, not yet pushed
back on.

**2026-07-30 — Container width standardized to max-w-7xl (1280px), padding gets an lg tier**
User reported that on a MacBook Air at full width, every section capped at max-w-5xl
(1024px) or narrower, with no scaling beyond that — large dead margins on both sides,
and inconsistent widths between sections (some 5xl, one was 6xl) made the page feel
uneven rather than deliberately restrained. Fix: every non-prose section (nav, footer,
how-it-works, example-log-entries gallery, who's-it-for, partnerships segments) now
shares one consistent max-w-7xl, and horizontal padding gained an `lg:px-8` tier
(previously stopped at `sm:px-6`). Pure-prose centered sections (hero text, problem,
final CTA text, partnerships intro/contact) intentionally kept their narrower max-w
(2xl/3xl) for readability — widening body copy past ~70ch actively hurts readability,
so that wasn't part of the fix. Also bumped a few internal elements to use the extra
room (gallery gap, who's-it-for image size/gap).

**2026-07-30 — RecCard gained a `compact` prop**
Needed for the two-card "With Log" layout (Dinner + Coffee cards on one photo collage).
The previous approach of overriding just the outer wrapper's padding/text-size via the
`class` prop didn't work — Tailwind utility classes on child elements (e.g. the place
name's own `text-xl`) don't inherit from a parent's classes, so the cards weren't
actually shrinking, just getting less outer padding. `compact` now scales every internal
element (chips, place name, avatar circle, tip text). Also fixed a real mobile bug this
surfaced: two cards at `w-[52%]` each would total ~104% of container width and collide
on a 375px screen — narrowed to `w-[44%] max-w-[150px]` on mobile, `sm:w-[48%]
sm:max-w-[180px]` above that.

**2026-07-30 — Nav: both links hidden below `sm`, not just "Home"**
At 375px, wordmark + "Partnerships" + the "Get Early Access" button was too tight to
reliably avoid wrapping. Both nav links now hide below `sm` (previously only "Home"
did) — mobile nav is just the wordmark and the CTA button. Partnerships is still
reachable from the footer on mobile.

**2026-07-30 — Problem/solution split into two mirrored two-column sections**
The single "how it works" section (Scattered | arrow | With Log, one 3-column grid) is
gone. Now: "The problem" section is text-left / scattered-fragments-right, and a
separate "The solution" section right below it is photo-collage-left / text-right
(eyebrow "Our solution" + header + subtext). The connecting arrow icon was dropped — it
was built for a single horizontal 3-column row and doesn't have a natural place once
that row split into two stacked sections. If a connecting visual is wanted between the
two sections again, it needs a fresh treatment, not the old arrow reinstated as-is.

**2026-07-30 — Nav is glass again (reversed the earlier "solid, blend in" decision)**
Earlier the same day, nav went solid `bg-bg` per an explicit "no line, blend into
background" request. User then asked for the opposite: translucent nav where scrolled
content is visible/blurred behind it. Added `.glass-nav` (translucent + backdrop-blur,
no radius, no shadow/border — keeps the "no hard line" intent while being genuinely
glass). If asked to make nav flat again, `bg-bg` was the prior state; don't reach for a
border/shadow as the fix for "too plain," that's what got reversed.

**2026-07-30 — CTA button text: Moss green, not Ink**
"Get Early Access" buttons (nav, hero, final CTA) changed from `text-primary` (Ink,
near-black-green, barely reads as "green") to `text-secondary` (Moss, the brand book's
actual green accent) + `font-semibold`, on the existing `.glass-pill` background — for
more visual pop/enticement per explicit request. Scoped to the three outward-facing
trigger buttons only; the waitlist modal's own internal submit button was left solid
(bg-primary/text-bone) from an earlier decision (glass-on-glass over the modal's own
glass card would reduce legibility of the one action that matters there) — wasn't asked
to change this pass, flagging in case it should match too.

**2026-07-30 — Homepage section order locked**
Hero → The problem → How it works → **The solution** → What gets logged → Who it's for
→ Final CTA. "The solution" is a new section: it's the two-photo offset collage + mock
rec card that used to live inside the hero (text-left/photo-right). Moved out per
explicit request — hero and that visual needed to read as two distinct sections, not
one merged block. Hero is now text-only (headline/subhead/CTA), centered, on a subtle
sage-to-white gradient wash, filling the viewport with a scroll cue at the bottom. Do
not re-merge the solution visual back into the hero without being asked again — this
exact back-and-forth already happened once.

**2026-08-02 — Solution section: matched photo borders, fixed card overlap, added category-tag colors**
The front photo's `ring-4 ring-bg` border was removed so both photos in the collage read as the same borderless treatment. The Activity (formerly Dinner) card was repositioned from flush-corner (`bottom-1.5 left-1.5`, sitting entirely inside its photo) to straddling the photo's top edge (`left-[2%] top-[30%]`), matching the Cafe (formerly Coffee) card's existing bottom-edge overlap. RecCard gained an optional `tagColor` prop (`sage` default / `blue` / `brown`) — added `--color-tag-blue` and `--color-tag-brown` tokens plus `.chip-blue`/`.chip-brown` classes in global.css, explicitly scoped to category tags only. These two colors are outside log_brand.pdf's palette — a deliberate, requested deviation, not an accidental one.

**2026-08-02 — How it works: rebuilt as three alternating photo/visual rows (superseded, see 2026-08-03)**
Replaced the flat 3-column icon grid with three stacked rows, each pairing copy with a bespoke illustrative visual (01/03 text-left, 02 text-right). 01 used a real photo (bakery/coffee order) with a `.glass` "Logged automatically" badge; 02 an abstract SVG node-graph on `.stage-dark`; 03 a scattered cluster of `.glass` tiles for Google/Photos/Resi/Calendar over a light gradient glow. User feedback the next day: felt conflicted on it — the three visuals (photo, dark-stage graph, light-gradient tile cluster) didn't read as one consistent system. Headline change ("We make sure you always know what to do.") and step 3's present-tense booking copy carried over into the redesign below.

**2026-08-03 — How it works: unified into three "specimen card" columns**
Rebuilt again per explicit request to fix the inconsistency above and read as clearly different formatting from the alternating-row rhythm used in Problem/Solution elsewhere on the page. Researched Linear (numbered sections, bold headline + 1-2 sentence copy + large visual, generous rhythm) and Offseason (layered discovery, no numbering) for reference before building — see request. Now: three equal columns (not alternating), each with a large Linear-style display numeral (01/02/03, not a small icon-in-circle badge), headline, one-sentence body, then an identical `.stage-dark` panel pinned to the bottom of the column via `mt-auto` (so panels align across columns regardless of copy length). The real bakery photo from the previous pass was dropped — 01 is now a location-pin icon in a `.glass` circle with a `.pulse-ring` animation plus the same "Logged automatically" badge; 03's tile cluster moved from a light gradient glow onto the same dark stage as 01/02, arranged as a centered row of glass circles instead of scattered absolute positions. Deliberate choice: made the whole section photo-free and abstract/iconographic rather than mixing one real photo with two illustrations — the inconsistency was the original complaint, and "friend network" and "app integrations" aren't naturally photographable subjects anyway, so full-abstract was the more honest, consistent option than sourcing a forced photo for step 1 alone. Node-graph SVG and pulse-dot animation reused verbatim from the previous pass, just resized and renamed (`.graph-pulse` → `.pulse-dot`) to sit alongside the new `.pulse-ring`. No new photo assets needed for this section as a result — flagged to the user with the option to swap in a real photo for step 1 later if they want a warmer touch there, at the cost of the new consistency.

**2026-08-03 — Problem section: real screenshots replace the tan mock cards**
The four flat `.surface-paper` (Sand/tan) fragment cards — a text bubble, a Notes snippet, a "SAVED" chip, a voice-memo bubble — were all typeset mockups, not real content. Replaced with four actual screenshots the user provided (saved to `src/assets/problem/`): a Notes app trip itinerary, an Apple Maps saved-places Guide, a saved Instagram Reel ("How to do Mexico City right — save this"), and an iMessage voice-memo bubble. Kept the same scattered/rotated collage motif (each card independently rotated ±2-3°, overlapping, the Reel screenshot pinned on top as the visual anchor via z-10) but the collage wrapper grew from `h-[280px] sm:h-[320px]` to `h-[440px] sm:h-[500px]` to fit real portrait screenshots instead of a few lines of mock text. This actually strengthens the "scattered across every app" premise — four distinct real apps shown (Notes, Maps, Instagram, iMessage) instead of three generic mocks plus a text bubble. Flagged to the user: the voice-memo screenshot's contact photo shows a child's face — a live, real, identifiable image on a public marketing site — worth a second look/blur/crop before shipping, not blocked on it since the user supplied and re-sent the image directly.

Pasted-image caveat re-confirmed: images pasted directly into chat aren't files I can read from disk (only the Read tool can see them, and only in that turn). This round, the user had actually taken macOS screenshots first (files existed on their Desktop), which is how they got imported — but the four brand-logo images sent alongside them (Google Calendar, Apple Photos, OpenTable, Google "G") were not screenshot files and aren't on disk anywhere findable, so "How it works" step 3 is still waiting on those being saved to a folder.

Note found while copying: macOS screenshot filenames use a narrow no-break space (U+202F) before "AM"/"PM", not a regular space — a literal typed/quoted path for one of these files will fail with "No such file or directory" even though `ls`/`find` list it fine. Use a shell glob (`Screenshot*9.47.02*.png`) to match instead of typing the exact name.

**2026-08-04 — Section-gap spacing tightened in two spots**
Hero→Problem and Solution→How-it-works both felt like too much dead space. Root cause: Problem only ever had a `pt` (relying on the section before/after for the other side), but Solution had a full `py` and How-it-works also had a full `py` — so Solution→How-it-works was stacking two full `--spacing-section` gaps into one. Added `--spacing-section-tight` (`clamp(2.5rem, 5vw, 4.5rem)`, roughly half the default) in global.css, scoped narrowly: Problem's `pt` and Solution's `pb` now use the tight value; every other section's spacing is untouched. Don't reach for `--spacing-section-tight` elsewhere without checking whether the same double-gap problem actually exists there.

**2026-08-04 — Finds on Log subtext widened to avoid a forced 2-line wrap**
The subtext under "Your next favorite experience." was capped at `max-w-xl`, which wrapped it to 2 lines even on wide desktop viewports where there was plenty of room for one. Widened to `max-w-3xl` so it only wraps when the viewport genuinely doesn't have room — not a fixed line-break.

**2026-08-04 — Who it's for: new copy, header/subtext share one max-width**
Headline → "Built for everyone to have great taste." Body copy replaced per explicit dictation (including "vetted in what your network loves" as given, not smoothed to "vetted by" — flagged, not silently changed). Both the `h2` and the following `p` now carry the same `max-w-lg` so they wrap to an identical column width and their right edges align — previously the header had no max-width (so it ran wider than the body) while the body was capped at `max-w-xl`, giving the two blocks mismatched right edges.

**2026-08-04 — Who it's for: expanded to full viewport height**
Was a compact content-height section (photo + text, sized to its own content). Now `min-h-dvh flex items-center` (same `dvh` pattern the hero uses, mobile-chrome-safe) so it fills the viewport like the hero does, with the existing photo/text pair vertically centered inside it. Scaled the accent photo up (`sm:w-[220px] lg:w-[260px]` → `sm:w-[300px] lg:w-[420px]`) and the headline (`clamp(2rem,4.5vw,3rem)` → `clamp(2.25rem,5.5vw,3.75rem)`) so the content has enough visual weight to not look lost in the taller section — not explicitly asked for, but a plain height increase alone would've left a small photo and normal-size text floating in a lot of empty space. The photo is still `hidden` below `sm` (pre-existing), which combined with the new full-height section means mobile is now just eyebrow+headline+body vertically centered with a lot of surrounding empty space — worth a look at 375px, may want the photo reinstated on mobile now that there's room for it.

**2026-08-04 — Waitlist modal rebuilt: SMS referral flow (frontend only, no backend yet)**
Replaced the old First/Last/Email form with the flow from the Offseason reference screenshots, adapted: Name / Phone / City / SMS-consent checkbox → submit ("Refer a friend to get on the list →") → a referral screen ("You're #[n] on the list — refer two friends to skip the line") with two "Send to friend" buttons that open `sms:&body=...` (device Messages app, prefilled with a referral link) via `WaitlistModal.astro`. Corrected the consent checkbox copy from the reference's literal "Offseason Wellness" to "Log" before implementing — using another company's name in an SMS-consent statement would misrepresent who the user is opting into messages from, not just a copy nit. Added a `/privacy` page (draft, explicitly flagged as needing legal review — see the page itself) since the checkbox links to a Privacy Policy and none existed; added to the footer nav.

Three things are placeholders, clearly commented in the component, not wired to anything real:
1. **Waitlist position** — random number, not a real count.
2. **Referral code** — `Math.random().toString(36)`, not backend-issued or trackable.
3. **"Sent" confirmation** — optimistic; flips the button state and shows "You're confirmed on the list" the instant the `sms:` link is triggered, not after a verified send. This is a hard technical ceiling, not a shortcut I took: a website cannot observe what happens inside the native Messages app after handing off via `sms:` — no send event, no delivery receipt, nothing. Real referral credit has to be attributed later, server-side, when the referred friend actually completes their own signup via the `?ref=` link — that's the only verifiable signal, and it's a different (async) mechanism than "did they press send," which the original request assumed was checkable. Flagged to the user rather than building something that fakes verification.

**2026-08-04 — Bug: waitlist modal never opened on localhost**
Root cause: `WaitlistModal.astro`'s script only ever did `document.addEventListener("astro:page-load", initWaitlist)` — no direct call. `astro:page-load` is synthesized by Astro's View Transitions router (`<ClientRouter />`); this site doesn't use it (confirmed: not in `Layout.astro`), so the event never fires and `initWaitlist` never ran, meaning zero click listeners were ever attached to any "Get Early Access" button. Every other script on the site (hero zoom, reveal-on-scroll, partnerships form) calls its init function directly *and* listens for the event — this one was the one exception, and it was already like that before this session's rewrite (pre-existing bug, just never surfaced since no one had clicked through the old simpler form). Fixed by adding `initWaitlist();` right before the `addEventListener` call. If a future script only registers for `astro:page-load` without a direct call, check this first.

Backend this needs before launch (not built, written up for the user instead): a signups table (name, phone, city, sms_consent + timestamp, referral_code, referred_by, position), an insert path (Supabase client-side call with RLS restricting the anon key to insert-only is the lowest-friction option since the site is static output with no adapter/API routes configured — no astro.config change required), and a referral-attribution path that credits the referrer when `?ref=CODE` shows up on a completed signup. Real SMS sent *from* Log (vs. the peer-to-peer Messages handoff this flow uses) is a separate, much bigger lift — Twilio or similar plus A2P 10DLC carrier registration — only needed if Log itself starts texting users directly, not for this referral mechanic.

**2026-08-04 — "Who it's for" section removed**
Cut entirely (photo, headline, body copy, the full-viewport-height treatment from earlier the same day) per explicit request. Final CTA ("Have you logged it yet?") now follows directly after "Finds on Log" — it already sat immediately below "Who it's for" in the file, so this was a straight deletion, not a reorder. Also dropped the now-unused `whoAccent` (Monet) photo import. Homepage order is now: Hero → Problem → Solution → How it works → Finds on Log → Final CTA.

**2026-08-04 — "How it works" section removed entirely**
Cut per explicit request — the whole three-column "specimen card" section (numerals, node-graph SVG, integration-tile cluster) along with its dedicated `.pulse-ring`/`.pulse-dot` style block. Homepage order is now Hero → Problem → Solution → Finds on Log → Final CTA. If a mechanism-explainer section is wanted again later, don't reach back for the node-graph/specimen-card treatment without checking whether it's actually wanted again — this is the second full rebuild-then-removal of this section in as many days.

**2026-08-04 — Partnerships page hidden, not deleted**
Removed the `/partnerships` link from Nav and Footer per "hide the partnerships page" — read as unlink, not delete, since that's the more reversible/conservative reading and the page itself isn't broken. `src/pages/partnerships.astro` is untouched and still resolves if visited directly; it's just no longer reachable from anywhere on the site. If the intent was actually to take it offline entirely (404, or gate it), that's a different, larger change — flag if that's what's wanted. Nav's `links` array is now empty in practice (was just "Home," which was redundant with the wordmark already linking to `/`) — removed the whole links map from Nav.astro rather than leave a single dead entry, and cleaned up the now-unused `currentPath` prop plumbing (Layout.astro → Nav.astro) that existed only to highlight the active nav link.

**2026-08-04 — Finds on Log intro centered**
Eyebrow/headline/subtext for the gallery section changed from left-aligned to centered (`text-center` + `justify-center` on the eyebrow + `mx-auto` on the capped-width subtext) per explicit request.

**2026-08-04 — Problem section: swapped in a second real-screenshot set**
Replaced 3 of the 4 scattered screenshots (kept the Notes/Mexico City itinerary): out with the Maps CDMX guide, the Reel, and the first voice memo; in with a Maps "best things to do in LA" guide, a ChatGPT "what should I do tonight in SF" screenshot, an Instagram "your perfect NYC weekend itinerary" post, and a new WhatsApp voice memo (1:35). Broadened from all-Mexico-City to multiple cities, which reads better as "this happens everywhere," not just one trip. Went from 4 cards to 5 — three of the new screenshots are much taller/narrower than the old set (1206×2622, ~2.17 h/w ratio vs. the Notes card's 1.24), so the collage wrapper grew again (`h-[440px] sm:h-[500px]` → `h-[580px] sm:h-[620px] lg:h-[660px]`) and each card was sized down (~30–38% width instead of ~44–52%) to keep a "scattered but not overlapping" layout per explicit request, rather than the denser overlapping pile the first version used.

Two things worth a second look before this ships: the Instagram post is a real third-party creator's content (@citygirlswhowalk), same category of concern flagged for the earlier Reel screenshot — displaying it as Log's own marketing imagery can read as implied endorsement/reuse without permission. And the new voice-memo screenshot's contact photo is a real, identifiable person (not the child from the previous version, but still a real photo) — same flag as before, still applies.

**2026-08-04 — Problem section: tightened the scatter, more overlap**
User feedback: the 5-card scatter (added earlier the same day) had "wayyy too much white space" down the middle — the left column (Notes, Maps) and right column (ChatGPT, Instagram) never actually touched. Rebuilt as one continuous overlapping cluster instead of two clean columns: switched every card to `left-[%]` positioning (dropped `right-[%]` on the ones that had it) so overlap is easy to reason about directly, widened each card 2-6 percentage points, increased rotation angles (±2–6° instead of ±2–3°) for a more organic/random feel, and layered z-index 10→40 bottom-to-top so the stack reads intentional rather than accidental. Container height trimmed slightly (`580/620/660` → `560/600/640`) since overlap needs less total footprint than two separated columns.

**2026-08-04 — Finds on Log gallery: full rebuild with 8 new real photos + category tags**
Replaced all 8 old `photos2` gallery photos with a new real set (`src/assets/gallery2/`) matched to explicit category/city/tag data: Nightlife (Prague), Dinner (Seattle), Cafe (New York), Museum (Mexico City), Nature ×2 (Paris, Los Angeles), Beauty (San Francisco), Shopping (New York). Each card now has three UI elements instead of one: the existing sage match-% pill (top-right, unchanged), a new category-tag pill (top-left, one distinct color per category — reused `--color-tag-blue`/`-brown` from the RecCard system for Shopping/Cafe, added five new tokens for Nightlife/Dinner/Museum/Nature/Beauty), and the bottom glass panel now shows two lines — the caption, then a smaller muted line with a pin icon + city (state for US cities, country for international, per explicit spec). Match percentages weren't specified in the brief — invented reasonable values (88–97%), flagged here since they're placeholder-quality, not measured.

Four of the eight source photos (bar/dinner/matcha/jardin) were actually HEIC despite `.jpg` names — that's why they failed to render when first pasted into chat ("image processing is unavailable"). Converted with `sips -s format jpeg` and downsized to a 1600px max edge before importing. One of them (jardin) lost its EXIF orientation in that conversion and came out sideways — caught by viewing the converted file before wiring it up, fixed with `sips -r 90`. Worth checking the other three at a glance before considering this done, same failure mode could apply.

Note: the voice-memo screenshot the user re-attached this round is pixel-identical to the one already in place from earlier the same day (`voice-memo-2.jpg`, unchanged 983×281) — treated as a no-op, not re-implemented.

**2026-08-04 — Final CTA background swapped to NYC skyline**
`ctaBg` (Public Market neon sign at night) → a new NYC skyline-over-Central-Park photo (`src/assets/gallery2/nyc.jpg`, from the user's own library, downsized from 1536×2048 to a 1800px max edge before importing).

**2026-08-04 — Waitlist modal copy rewrite; added Terms of Service**
Step 1: headline → "Always be in the know.", subhead → "Sign up for early access." Checkbox now links both Privacy Policy and a new Terms of Service page (`/terms`, same "draft, not lawyer-reviewed" framing as `/privacy`, added to the footer nav too). Step 2 (referral): headline simplified to "You're on the list!" — dropped the random placeholder waitlist-position number entirely rather than keep faking it; subhead → "Want in first? Refer 2 friends with great taste." The single "confirmed" message is now a 2-step progress readout instead of a flat boolean: sending to friend 1 shows "1/2 done", sending to friend 2 shows "We moved you up the list!" — tracked via a `sentCount` counter in the script. Same caveat as before still applies: this is optimistic UI on click, not a verified send.

**2026-08-04 — Real Terms of Service transcribed in full (replaces the draft)**
`/terms` now has the user's actual, complete Terms of Service (Log Social, LLC — Alaska-registered, 31 sections, DMCA agent, arbitration clause, Section 230, Apple App Store third-party-beneficiary terms, FTC review-authenticity rules, etc.), replacing the earlier placeholder draft. Transcribed verbatim — not summarized, not edited — except: (1) added `id` anchors + a linked table of contents for usability, since this is now a real document people might actually need to navigate, not a stub; (2) split section 5's prohibited-activities list and section 6's contributions-representations list into proper `<li>` items — the pasted text had lost its original line breaks so several bullets were run together mid-sentence (e.g. "...Services.Use any information..." with no space); reconstructed the boundaries by sentence/clause, matches a recognizable standard-template structure. Given the length (~9,000 words) and that this is a real legal document, worth a proofread pass against the source rather than trusting the transcription blind.

`/privacy` now also has the real, complete Privacy Notice (received in full in a follow-up message) — same verbatim-transcription treatment as `/terms`: linked table of contents with `id` anchors, the state-privacy-rights table (§12) rendered as a real `<table>` in an `overflow-x-auto` wrapper per CLAUDE.md's wide-content rule, "In Short" callouts kept as a small italic lead-in under each heading. Both legal pages are now real content, not placeholders — the earlier draft framing ("has not been reviewed by a lawyer") was removed since this is the user's actual policy, not a stub.

**2026-08-04 — Log wordmark restored to a fixed top-left corner (site-wide)**
Added a small `.glass` pill with the "Log" wordmark, `position: fixed` top-left, in `Layout.astro` — so it's on every page, not just the homepage, and persists on scroll (unlike the old sticky nav bar, which is still fully removed). Used `.glass` rather than plain text so it stays legible over both light sections and the dark Final CTA photo, without reintroducing a full bar. The hero's own centered "Log" wordmark (added earlier the same day, replacing "Beta is live") is untouched — the two serve different purposes: one is the hero's one-time brand moment, the other is the persistent way back to `/` from anywhere on the site.

**2026-08-04 — Hero background: ported a WebGL shader from React to vanilla TS**
User supplied a full React/"shadcn" component (a zero-dependency raw-WebGL simplex-noise shader, MIT-adjacent Paper Shaders lineage, Apache-2.0) with a generic "integrate this into a shadcn project" prompt. Same situation as the earlier hero-effect request this project already resolved: no React/Next.js/shadcn here, so ported the component natively rather than pulling in a framework — the GLSL and raw WebGL calls are framework-agnostic anyway; only the `useRef`/`useEffect`/JSX wrapper was React-specific, and that maps directly onto this codebase's existing `initX(); document.addEventListener("astro:page-load", initX);` script convention. Lives in `index.astro` as a `<canvas id="hero-shader-canvas">` replacing the old `bg-gradient-to-b from-sage/20 via-bg to-bg` div, same `-z-10` layering.

Recolored from the reference's dark/moody default palette to Log's own — four near-white stops progressively picking up a whisper of Sage, never reading as more than "very light green, almost white" per the request. Also retuned the shader parameters for the softer effect this called for: lower intensity/higher paramA (smoother gradient, less posterized banding), lower contrast, much lower vignette (the reference's dark-corner vignette reads as moody; a near-white palette doesn't want that), added a little `warp` for a soft "glass distortion" quality, slowed the time-scale drift way down (-0.575 → -0.12) for an ambient rather than busy feel.

Deliberately dropped the reference's pointer-reactive cursor distortion (`cursorEnabled: false`) — the pinned zoom-word is already this page's one signature interactive moment (see the "Homepage section order locked" and hero-rebuild entries above); a second pointer-reactive effect right behind it would compete rather than support it, and CLAUDE.md is explicit that scattered effects read as AI-generated. If ambient pointer reactivity is wanted later, the plumbing is still in the ported code (`u_cursor` uniforms, commented-out-equivalent via the disabled flag) — it's a one-line flip, not a rebuild.

Respects `prefers-reduced-motion`: renders exactly one static frame and never starts the animation loop or attaches pointer listeners when reduced motion is on, same pattern as the hero zoom effect. Kept the reference's performance safeguards (IntersectionObserver pause when off-screen, visibilitychange pause when tab hidden, capped devicePixelRatio, and a pixel-budget-based downscale on very large/high-DPI viewports) since those directly serve CLAUDE.md's Lighthouse-90 non-negotiable — a continuously-animating full-screen WebGL canvas is a real perf cost if unmanaged.

**2026-08-04 — Hero: removed the centered wordmark, widened the shader palette**
Dropped the centered "Log" (font-wordmark, above the headline) entirely per explicit request — Log now only appears in the fixed top-left corner. The hero's `.hero-text` block starts directly at the headline again (removed the `mt-5` that existed to space it below the wordmark). Shader palette widened from a narrow 4-stop near-white wash to 7 distinct stops — 3 whites (pure, warm cream, cool mint) and 4 greens stepping from pale sage up to a soft moss accent, using Sage and Moss as two of the actual stops rather than only synthesized tints. Also increased `intensity` (0.12→0.28) and lowered `paramA` (0.75→0.5) so the extra colors actually read as distinguishable waves instead of blurring into one averaged tone — more stops alone wouldn't have been visible without loosening the smoothing that was tuned for the earlier single-wash version.

**2026-08-04 — Hero: faded the shader into the page background at the bottom edge**
The shader canvas fills the hero exactly, but the noise pattern doesn't know or care what's below it — wherever a green wave happened to land at the very bottom edge, it cut hard into the flat white (`--color-bg`) background of the Problem section right after it. Fixed with a simple compositing trick rather than touching the shader itself: a `pointer-events-none` gradient div (`from-transparent to-bg`, bottom third of the hero, same `-z-10` layer, painted after the canvas so it sits on top of it) fades whatever the shader is doing into solid white before the section ends. Cheaper and lower-risk than baking an edge-fade into the fragment shader.

**2026-08-05 — Added a Waitlist/SMS section to both real legal documents**
Neither the real Privacy Policy nor the real Terms of Service (both received verbatim from the user 2026-08-04) had anything specific to the waitlist's phone-number collection or the referral SMS flow — Privacy only listed "phone numbers" once as a generic bullet in §1, Terms had nothing at all. Added a new section to each, inserted where the document's own pattern of specialized/appended sections already lives (Privacy: after §17 Content Visibility, before the closing Updates/Contact/Review sections, renumbering 18→21; Terms: after §30 Authentic Reviews, before Contact Us, renumbering the old 31 to 32). Content covers: what's collected (name/phone/city) and why, the SMS consent/STOP-HELP/message-frequency language matching what's already in the waitlist modal checkbox, the no-third-party-sharing carrier-compliance boilerplate already used elsewhere in both docs, and an explicit statement that the "refer a friend" feature sends from the user's own device, not from Log. ToC entries and every subsequent section's visible number were updated in both files — anchor `id`s were left alone since only the display numbers shifted, not the fragment identifiers.

**2026-08-05 — Problem section scatter rebuilt as a diagonal cascade**
User marked up a screenshot with freehand red arrows/loops tracing a flowing diagonal through the photo cluster, asking for the layout to read more like that. Rebuilt all 5 positions as a top-left-to-bottom-right cascade (each card offset down-and-right from the last, `left`/`top` both increasing, z-index 10→50 in the same order) instead of the previous two-cluster-plus-bottom-bar arrangement — uses the container's full height and width more evenly as a byproduct. Freehand sketch interpretation is inherently approximate; flagged to the user that this is a best-effort read of the markup, not a traced copy.

**2026-08-05 — Finds on Log: 3 more photo swaps**
Jardin → a second Luxembourg Palace photo (`jardin2.jpg`, empty chairs/autumn, correctly oriented already, no rotation fix needed this time), Dinner → a restaurant patio photo (`dinner2.jpg`, notably low source resolution at 399×501 — flagged, may look soft at larger card sizes), Nightlife/"bar" → a second angle of the same Prague bar (`dog2.jpg` — misleadingly named, it's not a dog photo, just an oddly-named file from the user's library). Captions/tags/cities unchanged since only the photo was swapped, not the entry's identity. Deleted the three superseded files (`bar.jpg`, `dinner.jpg`, `jardin.jpg`) from `gallery2/`.

**2026-08-05 — Contact email unified to explore@logsocial.app**
Footer had the only remaining `zoe@logsocial.app` references (mailto link + visible text) — leftover from before the real legal docs (which already used explore@logsocial.app throughout) existed. Now consistent site-wide.

**2026-08-05 — Voice memo: cropped and repositioned to overlay the third photo**
No `convert`/`magick`/PIL available in this environment; used `ffmpeg -vf crop=...` instead (verified the crop boundary first by rendering test strips and reading them, rather than guessing pixel offsets) to trim the ~48px of white/wallpaper margin visible on the right edge of the bubble screenshot — `voice-memo-3.png` (926×210) → `voice-memo-4.png` (878×210), old file deleted. Repositioned the card from bottom-anchored to overlaying the top of the Maps LA card (the third photo, `left-[38%] top-[30%]`) per explicit request — now `left-[24%] top-[22%]`, widened to `w-[56%]` since the bubble is much wider than Maps LA itself, kept at the top z-index (`z-50`) so it visibly sits on top rather than behind.

**2026-08-05 — Voice memo pushed further down to cover the Instagram handle**
Previous position (`top-44%`) wasn't low enough to reach where the "citygirlswhowalk" handle actually sits, near the very bottom of the tall Instagram screenshot. Moved to `left-24% top-72%` to land on that specific region.

**2026-08-05 — Final CTA background swapped again**
NYC skyline → a Madrid street-at-sunset photo (`newpic.jpg`, from the user's library, downsized to a 1800px max edge). Old `nyc.jpg` removed.

**2026-08-05 — Mobile pass: fixed horizontal overflow, hero zoom clipping, Solution section order**
Root cause of the sitewide "white bar on the right": the glow effect behind the Solution section's photo collage used `-inset-8` (bleeds 32px past its own container on every side). That's fine on desktop where the container is narrow relative to the page, but on mobile the container is already full-width, so the bleed pushed past the actual viewport edge and made the whole document wider than 100vw. Fixed the specific cause (`-inset-4 sm:-inset-8`, proportionate bleed per breakpoint) and also added `overflow-x: hidden` on `html`/`body` globally as a safety net against any future instance of this same class of bug — audited the rest of `index.astro` for the same `-inset-*`/negative-position pattern and found no other instances.

Hero zoom-word bleeding off the left edge on mobile: `.hero-text` had no explicit width, so its measured `offsetWidth` (used to cap how large "best-informed" is allowed to scale) was subject to flexbox's default `min-width: auto` shrink-to-fit behavior rather than reliably matching the actual visible width. Added `w-full` alongside the existing `max-w-4xl`, so the measurement — and therefore the scale cap — is always based on the real available width instead of an ambiguous flex-computed one.

Solution section text/photo order on mobile: added `order-2 lg:order-1` (photo) / `order-1 lg:order-2` (text) — same `order-*` flip pattern already used on the partnerships page and the earlier how-it-works rebuild — so mobile shows text first without touching the deliberate photo-left/text-right desktop layout.

**2026-08-05 — Section gaps normalized to one consistent value**
Every inter-section gap now uses the same mechanism and the same (smaller) size, instead of some sections using `--spacing-section` and others `--spacing-section-tight`. Scheme: each section carries its own `pb` (bottom padding) as the *only* thing that creates the gap before the next section — no section adds its own `pt` to double up, except Problem (which follows the pinned Hero, a special case with no `pb` mechanism available on the hero side). Problem, Solution, and Finds-on-Log all now use `pt-6`/`pb-6` on mobile, `sm:pt-/pb-[var(--spacing-section-tight)]` above that — same value at every breakpoint, not just desktop. `--spacing-section` (the larger variable) is no longer used anywhere as an inter-section gap; still fine to reach for inside a section for internal spacing if a genuinely different rhythm is wanted there.

**2026-08-05 — Hero pin/zoom: removed, then restored with a much shorter hold (net outcome)**
Went through three passes the same day: (1) shrink the fade-zone/padding around the hero — didn't touch the actual cause; (2) remove the pinned effect entirely — fixed the gap but also killed a feature the user wanted kept; (3) the actual fix — restored the effect but corrected the real bug, which was never "the effect is bad," it was that after the word finished growing there was a long stretch of scroll (40% of the pin's extra 100vh = 40vh) where nothing changed on screen before the section released. Reduced `#hero-pin` from 200vh to 140vh (100vh of extra scroll → 40vh) and moved the growth/fade saturation point from 60% to 80% of that range, so the "locked" pause after the word reaches full size is a brief ~8vh beat instead of a ~40vh dead gap — grow → brief lock → release, same sequence as before, just proportioned so the lock reads as deliberate rather than broken. `initHeroZoom` (measure-max-scale + scroll-progress tracking) is back verbatim; only the two saturation constants (0.6→0.8 in both the fade and scale `calc()`s) and the wrapper height changed.
The previous fix (shrinking the fade zone and Problem's top padding) treated the wrong thing — those were only tens of pixels, and the actual gap the user was seeing was a full extra 100vh+ of dead scrolling. Root cause: `#hero-pin` is a 200vh wrapper around a `sticky` hero section, which is exactly double a normal viewport height by design — that's what "holds" the zoom-word-growth scroll effect. On mobile, once the "best-informed" word finishes growing (by `--hero-progress` 0.6) and the surrounding text has faded out, there's still another ~40% of that 100vh of extra scroll distance left before the section releases, during which the screen shows nothing changing — exactly the "whole page of white" being reported, since by that point the fade-text is invisible and there's nothing else happening.

Rather than tune the hold duration down, disabled the whole pinned-scroll mechanism below `sm` (640px): `#hero-pin` height is `auto` on mobile (only becomes `200vh` from `sm:` up via a media query, moved out of the old inline `style` attribute so it could be conditional), and the JS bails out immediately below 640px width alongside the existing `prefers-reduced-motion` check. Below `sm`, `--hero-progress` and `--hero-max-scale` just stay at their CSS defaults, so `.hero-fade` renders at full opacity and `.hero-zoom-word` at scale(1) — the hero is a normal, single-viewport-tall, fully-visible section with no extra scroll distance, and the Problem section follows immediately after (governed by the section-gap normalization from the same day). The word still reads as emphasized on mobile via its italic styling alone — the scroll-driven grow/fade was always additive on top of that, never the only signal. Desktop/tablet (`sm:` and up) keeps the full effect exactly as before, untouched.

**2026-08-05 — Found the real cause of the hero white-space regression: overflow-x:hidden broke position:sticky**
This is why the last two "fix the hero gap" passes didn't actually fix anything, and why it looked like the hold "wasn't working" — it genuinely wasn't. A few prompts before that, `overflow-x: hidden` was added to `html`/`body` as a blanket safety net for an unrelated horizontal-overflow bug. Per the CSS spec, setting `overflow-x` to a non-`visible` value while `overflow-y` is left at its default forces `overflow-y` to compute to `auto` — turning `body`/`html` into an unexpected scroll container, which silently breaks `position: sticky` for descendants in most browsers. With sticky broken, `#hero-pin`'s sticky child stopped pinning at all — it just scrolled normally with the page, and the wrapper's extra height (whatever it was set to at the time) became genuinely empty, un-pinned scroll-through space. All the "shorten the hold" tuning in the preceding entries was correctly diagnosing a symptom (extra scroll distance with nothing happening) but not the actual mechanism, since sticky wasn't functioning at all by that point.

Removed `overflow-x: hidden` from `html`/`body` entirely rather than trying to patch around it (e.g. also setting `overflow-y: visible` doesn't avoid the spec rule — the auto-computation happens regardless of which non-visible value is used or whether the other axis was set explicitly or left at its initial value; the only real fix is not touching body/html overflow at all). This is safe to remove now because the actual source of that original horizontal-overflow bug — the Solution section's `-inset-8` glow bleeding past the viewport edge on mobile — was already fixed at its root a few entries above; audited the rest of `src/` for the same bleed pattern and found nothing else. If a future horizontal-overflow bug shows up, fix it at its specific source (like this one), not with a blanket rule on the root elements — that's what caused this whole detour.

**2026-08-05 — Hero zoom-word: keep "friend." on the same line, bias growth rightward instead**
Diagnosed the left-bleed correctly (scaling from an off-center point since `best-informed` shares a line with `friend.`, so its own box isn't centered against the container), but the fix — forcing `friend.` onto its own line — was the wrong direction: the user wants the headline to stay 2 lines, not 3. Reverted the `<br />`. Real fix: added a `--hero-origin-x` custom property (default `50%`, set to `15%` on mobile in the same `measureMaxScale` pass that already runs on init/resize) and pointed `transform-origin`'s X at it instead of a hardcoded `50%`. With the origin anchored near the word's own left edge on mobile, growth is biased rightward — expanding into the middle of the shared line instead of symmetrically off the left edge. Desktop keeps `50%` (unchanged, not reported as broken there). The 0.94 mobile width-safety-margin from the previous entry stays as-is — now doing double duty as headroom for the rightward-biased growth, not just italic overhang.

**2026-08-05 — Solution section Cafe card + both collage photos swapped; Final CTA background swapped again**
Cafe card copy: "Go to Matcha 116" → "Coffee + Bagels", tip → "Maya — do the Apollo and Sant Ambroeus combo." (dictated as "san ambroeus," corrected to match the real business name visible on the coffee cup in the reference photo). `heroBack` (the larger right-side photo, which the Cafe card sits over) swapped from the Madrid street photo to `bagel.jpg` — a real takeout photo of bagel sandwiches, smoked salmon, and a Sant Ambroeus coffee cup. `heroFront` (the smaller left-side photo, which the Activity card — "New museum pop-up" — sits over) swapped from the Frida Kahlo courtyard house to `cool.jpg`, a museum fashion exhibit (mannequins in gowns amid an illuminated flower display) — a direct visual match for the "museum pop-up" copy it overlays. Final CTA background swapped again: the Madrid sunset street photo → `backnew.jpg`, a mountain-lake sunset with pink clouds reflected in still water. Source file was HEIC despite a `.jpg` extension and shot in landscape rotated 90°; converted via `sips -s format jpeg` and corrected orientation via `sips -r 90` before resizing, matching the established pattern for HEIC-mislabeled uploads. All three new photos live in `src/assets/photos2/` (`bagel.jpg`, `cool.jpg`, `backnew.jpg`), downsized to the same 2000px max-edge convention as the rest of that folder.

**2026-08-05 — Shipped to production: repo initialized, pushed to GitHub, live on www.logsocial.app**
The project had never been a git repo. Initialized it, added `.gitignore` (node_modules/.astro/dist/env files excluded), committed everything, and pushed to `bumsteadzoe-star/logwebsite` — the repo already wired to the `logsocial.app` domain via Vercel. That repo's existing `main` was a fully-built Next.js app (its own waitlist API, `/recs`, `/study-abroad`, `/share/*` pages, its own Supabase integration) — a materially different, more feature-complete site, not just an old marketing draft. Backed the old `main` up to a branch called `old-site-backup` before force-pushing this Astro site over it, so it's fully recoverable if needed. The Vercel project's Framework Preset was still locked to Next.js from the old site, so the first deploy attempt failed outright (`No Next.js version detected`) — added `vercel.json` (`{"framework": "astro", "buildCommand": "astro build", "outputDirectory": "dist"}`) to force correct detection regardless of the dashboard setting. Confirmed live afterward: homepage/`/privacy`/`/terms` serving the new site, old Next.js-only routes 404ing as expected.

**2026-08-05 — Phone field: added a country-code selector for international signups**
Waitlist form only ever collected a US-shaped phone number with no way to indicate a different country. Added a `<select>` of ~20 common country codes (US default, flag emoji + code) next to the phone `<input>`; on submit the two are concatenated (`"${countryCode} ${phone}"`) into the single `p_phone` value the Supabase RPC already expects — no backend schema change needed.

**2026-08-05 — SMS referral message copy rewritten**
"I think you'd love this..." → "You have great taste! Sign up for Log, know where to go and what to do based on what you and your network love: {link}" (dictated as lowercase "log" — capitalized to match the brand name's consistent capitalization everywhere else on the site, since that read as incidental casual typing rather than a deliberate stylistic choice, unlike verbatim-preserved dictated copy elsewhere like "Coffee + Bagels").

**2026-08-05 — Added Open Graph / Twitter Card meta tags (Layout.astro)**
The site had no explicit link-preview image, so SMS/iMessage previews were scraping whatever image the auto-fetcher found first in the DOM (one of the Problem section's screenshot mocks). Added `og:image`/`twitter:image` pointing at `/og-image.png` (plus title/description/url) so previews are controlled and consistent. The actual logo file is still pending — user's pasted-in-chat image isn't accessible to file tools; needs to be dropped in `public/og-image.png` once supplied as a real file.

**2026-08-05 — Solution section Activity card: "New museum pop-up" → "Museum pop-up"**
At the compact card's mobile width (`max-w-[150px]`), "New museum pop-up" set in Playfair Display wrapped to two lines, and the "97% match" chip wrapped too since the tag+match chip row was flex-shrinking below content width. Added `whitespace-nowrap` to the place text and both header chips in `RecCard.astro` (so they hold single-line instead of silently shrink-wrapping), and shortened the Activity card's copy to fit the available width instead of shrinking the type past a readable size.

**2026-08-05 — Activity card tip shortened; card nudged up**
Tip "Zoe — a must do before it closes in a few weeks." wrapped past 2 lines in the friend-tip block; shortened to "Closes in a few weeks." so the block holds 2 lines. Moved the card from `top-[30%]` to `top-[24%]` so it overlaps less of the front (bottom-left) photo underneath.

**2026-12-06 — New direction: "correspondence" (supersedes the Log-era system)**
Adopted `redesign-brief.md` and `references/redesign-2026-12/` as the source of truth;
CLAUDE.md and copy.md rewritten to match. Why: the site described an idea instead of a
moment ("the knowledge of your best-informed friend", "shared brain"), spoke investor
instead of person ("network effect", "degree friend", match % with no place name), hid
the product (no app screens, no Rex, no autolog, no booking), and looked templated
(Playfair + Inter + DM Serif, a claret pill with a heavy shadow, one sepia photo).
- **Idea:** correspondence. A vouch is a stamp of approval passed between friends: recs
  as postcards or notes from a friend, the Vouch circle stamp as the recurring mark,
  perforated edges on stamps, the occasional polaroid. One idea carried through, not
  generic sections.
- **Positioning:** "Vouch is where your people's favorite places live, with Rex to turn
  them into plans." The page's spine is three problems and three answers: friends'
  vouches; autolog from your camera roll; Rex plans and books.
- **Palette:** green scale around Fresh-Cut (green-900 #052F17), warm neutral scale,
  claret-500 accent under 5%. Replaces Ink/Bone/Moss/Stone/Sage/Sand/Mist and the
  category-tag colours.
- **Type:** Georgia Pro Light display, Georgia body, Georgia small caps for labels, no
  sans. Replaces Playfair + Inter + the DM Serif wordmark. System Georgia is the
  fallback until the Georgia Pro web licence and WOFF2 files exist.
- **Glass:** narrowed to an accent (the hero card over a full-bleed photo, ref 02).
  No longer the defining material.
- **Page order:** Nav → Hero → The problem → How it works → Meet Rex → Proof → Final CTA
  → Footer. The "solution" section and the "Finds on Vouch" gallery are not in it.
- **CTA:** "Request an invite" opens the waitlist modal, with "Already have a code?
  Download on the App Store." underneath. Replaces "Get Early Access" and the direct
  App Store links.
- **Claims:** Rex's live abilities are exactly the table in copy.md. Resy reservations
  are live; OpenTable only opens a link; group decide is "coming soon". This reverses
  the old rule that booking and itinerary planning were "in development".
- **Proof:** real vouches from Zoe only. No invented quotes, names or stats.

No longer in force (kept above for history): the 2026-07-30 palette, type pairing,
liquid-glass direction, white background, log_brand.pdf adoption, "Get Early Access"
CTA and glass nav; the 2026-08-04 fixed corner wordmark and hidden partnerships link
(the brief links "For businesses" from nav and footer again); the hero WebGL shader and
pinned zoom-word (the hero is now a photo). The Rejected entry "cream background +
travel photography" is deliberately reversed in part: the page goes back to warm
neutrals (neutral-50/100, not the old #F5F3EC cream), but photos are people at places,
not vacation postcards.

**2026-12-06 — Foundation build: decisions made while implementing nav + hero**
- **Italic means someone's voice.** Italic display is for words a person said (Rex
  prompts, vouch quotes), never for emphasis inside a headline. The hero headline has no
  italic word. This is stricter than "one italic word per headline at most".
- **Labels only where they carry information.** The hero keeps "Invite only / Now in
  beta" because it is a real status; section heads don't get a decorative eyebrow each.
- **Nav is paper, not glass.** A neutral-50 pill with a hairline, sitting on the hero
  photo (ref 05). Glass stays reserved for the hero card, so the nav doesn't compete with
  it (same reasoning as the 2026-07-30 rejection of the glass-pill nav). The pill's left
  edge lines up with the hero card's left edge at every breakpoint.
- **Georgia Pro loads only if the files exist.** `FontFaces.astro` emits `@font-face`
  and preloads only for WOFF2 files present in `public/fonts`
  (`GeorgiaPro-Light.woff2`, `-LightItalic`, `-Regular`, `-Italic`), with
  `font-display: optional`. Until then everything renders in system Georgia, no 404s.
- **Legacy tokens are aliases, not hexes.** `--color-text`, `--color-bone`,
  `--color-sage` etc. now point at the new scale in an `@theme inline` block, because
  privacy, terms, partnerships and the modal use them ~420 times. Delete the aliases once
  those pages are rebuilt.
- **Hero photo:** `src/assets/photos/40760010_2.jpg` (forest picnic, film scan),
  pre-encoded to AVIF with synthetic film grain plus JPEG fallback, with a separate
  portrait crop below 768px. The Jardin du Luxembourg photo from the old site was tested
  and lost: the glass turned into a beige panel over its grey sky, it's soft at hero
  size, and it reads as travel. Still wanted: a landscape ≥2400px of friends at a spot,
  people in the right half (described in the comment in `Hero.astro`).
- **Removed:** the WebGL shader hero, the pinned zoom word, the fixed corner wordmark
  badge, and the Playfair / Inter / DM Serif files.
- **Dev environment:** the "dev server / sharp hangs" were iCloud evicting
  `node_modules` files (the native `.node` binaries were "dataless"), not sharp. Fix:
  re-download them, or keep `node_modules` out of iCloud-synced `~/Documents`.

**2026-12-06 — Rex section, full-page review, and the legacy sections replaced**
- **Rex is a ledger, not a feature grid.** "You say" (italic display, someone's voice,
  hanging quote) → "Rex does" (body), hairline rows, sticky phone beside it on tablet
  and up. The phone sits on the same left edge as the section header. Group decide is
  a claret postmark "Coming soon", never live. Motion: each "Rex does" line types once
  as its row comes into view; the text is in the DOM from the start (overlay types over
  transparent text, so no layout shift), skipped under reduced motion.
- **Gotcha:** elements created by a component's `<script>` carry no Astro scope
  attribute, so their selectors must be `:global(...)` under a scoped parent. The
  typing overlay rendered inline (and shifted layout) until this was fixed.
- **Removed "The solution" and "Finds on Vouch".** Neither is in the brief's page
  order, and between them they held most of the page's AI tells: "97% match" on every
  card (stats nobody gave us), glass rec cards with drop shadows, a blurred gradient
  glow, a centred grid of identical tiles with hover-scale, fade-up on every block,
  "your network" / "experiences" / "hidden favorites" copy.
- **"How it works" built in their place** from copy.md: three alternating chapters,
  current-site photos only. Ch1: overlapping photos with a friend's note laid on top.
  Ch2: a camera roll where one photo carries the Vouch stamp and a place tag. Ch3: a
  polaroid of the table. No numbering (it isn't a strict sequence) and no motion.
- **The problem** now uses copy.md's headline and body; the real collage stays, with
  depth from overlap + hairline instead of `shadow-xl`.
- **Final CTA** is a green-900 rounded frame that mirrors the hero frame (same inset
  and radius), left-aligned, sealed with a paper-tone Vouch stamp (claret has no
  contrast on green). "Request an invite" opens the waitlist modal; "Get Early Access"
  and "Have you logged it yet?" are gone.
- **Section rhythm:** every homepage section uses `--spacing-section` top padding and
  the same 80rem / 1.25–2–4rem container, instead of the old mix of `pt-6` and `10rem`.
- **Performance:** Lighthouse mobile 56 → 91–92 (desktop 100). The ~9s main-thread
  block was the hero stamp's press animation repainting its perforation mask every
  frame; `will-change: transform, opacity` on the stamp fixed it. Also inlined the CSS
  (`build.inlineStylesheets: 'always'`) and pre-sized every homepage image to 2× its
  display size (the collage served 4.8 MB / 2.4 MB / 1.1 MB PNGs before). Remaining
  mobile LCP (~3.4s simulated) is the hero photo sharing bandwidth with below-fold
  lazy images in Lighthouse's network model; there is little headroom above 90.
- **Never animate a masked element without `will-change`** (stamps, the vouch mark).

**2026-12-06 — Hero becomes a short scroll story (after the "Tidewell" reference)**
Zoe shared a scroll-story page and prompt ("Tides in Motion") as the feel she wants
for the hero: its photo-card scroll and its opening. Built as
`src/components/HeroStory.astro`, replacing `Hero.astro` on the homepage (Hero.astro
is kept, unused, in case we roll back).
- **What we took:** a pinned stage; photo prints dealt in as a fan, then scattering
  to the edges, then gathering into a pile; a large centred statement revealed word by
  word with a small photo set into the line; one print opening into the full-bleed
  panel; a little per-print inertia.
- **What we left out on purpose:**
  - the pixel-icon headline morph, paper plane, sky video and camera zoom;
  - the 950vh horizontal manifesto;
  - wheel hijacking (native scroll only);
  - blur-in reveals;
  - its Inter type and its colours.
- **Length:** 300svh in all (about two screens of pinned scroll; the reference runs
  ~25 screens). It ends on the same framed-photo-plus-glass-postcard as the old hero,
  so the hand-off into "Every good rec gets lost." is unchanged.
- **Copy:**
  - the sub becomes the statement;
  - the postcard carries headline option 2, "Go where your friends go.", so the
    page doesn't print the H1 twice;
  - the opening screen is the H1 + CTA only. "Invite only / Now in beta" moved
    onto the postcard.
- **Photos:**
  - seven prints, none repeated from How it works: pastries, a bar, tacos, the
    forest (centre, stamped, becomes the frame), a flower shop, a record shop, a
    night walk;
  - a pasta chip in the statement;
  - pre-sized to 440/240px in `src/assets/hero/cards`;
  - the pastries source carried a 60 KB "Apple Poppy" ICC profile and was
    converted to sRGB first.
- **Accessibility:**
  - reduced motion and no-JS get a static stack (headline → still fan →
    statement → frame), not the pinned stage;
  - the postcard is `visibility: hidden` until it lands, so it's out of the tab
    order until visible.
- **Performance:**
  - the loop runs only while the section is on screen and something is moving;
  - it reads scroll from a cached offset (no layout reads per frame) and writes
    a style only when its value changes;
  - the frame's 2000px photo isn't fetched until 1.2s after load or the first
    scroll.
  - Lighthouse mobile 95–100 over four cold runs (desktop 100, CLS 0). The first
    version, which read layout and rewrote ~30 styles every frame, scored 43 on a
    cold run.
- **Conflicts with CLAUDE.md, flagged for Zoe:**
  - "one motion moment per section": the story is several beats in one pinned
    section;
  - "don't centre everything": the opening and statement are centred, as in the
    reference. Everything after the hero stays left-aligned and editorial.
  - **Recommendation:** add a line to CLAUDE.md that the hero is the one place
    allowed a multi-beat, centred scroll story.

**2026-12-06 — Round 2: dark, glass, editorial (`redesign-fixes.md` supersedes the correspondence direction)**
Zoe reviewed the first build. `redesign-fixes.md` is now the top source of truth, above
`redesign-brief.md`, CLAUDE.md and copy.md. Why: the body was cluttered, hugged the
left with big empty space, didn't scale, and still read as AI-made. Every section used
the same label → headline → grey paragraph → decorative image template; tilted paper
was everywhere; the Rex ledger typed and froze mid-sentence; a "SCREENSHOT NEEDED"
placeholder shipped. The app is also moving to dark mode with more glass, and the site
follows the app.
- **Direction:** "a night-out magazine made by your friends." Warm near-black pages,
  forest-green bands, film-grain photos as the light source, big light serif headlines
  in neutral-50, glass only over a photo or a green gradient.
- **Signature object:** the Vouch print card, a real photo with a white border like
  Retro's printed card (ref 08). It's used for every "someone went here" example.
  No match %, no friend degree, no category chips.
- **Logo:** the quotation mark (`public/brand/quote-mark.svg`) in the nav, footer and
  favicon. The thumbprint stamp, perforations, postcards, polaroids and paper notes
  are all gone.
- **Claret:** retired, apart from at most a hover underline.
- **Hero:** keep the first hero (headline, print fan, word-by-word statement, pile).
  Delete the second hero (forest window and glass postcard). The pin ends when the
  pile settles, at about 200svh.
- **Body:** Problem → Three-up → Vouched → Rex → Cities → Final CTA → Footer, each
  with its own composition, taken from Places by Raya, Partiful, Retro and Opal.
  The three chapters, the camera roll, the polaroid and the Rex ledger are replaced.
- **Layout:** 1440 container with a fluid gutter and a 12-column grid. Centred
  compositions are allowed, on 8 columns. Section padding is
  `clamp(88px, 11vw, 176px)`. Labels only on nav targets ("How it works", "Rex").
- **Type:** still Georgia only. Light is never used below 24px. Fluid scale: hero H1
  `clamp(3rem, 7vw, 8rem)`, H2 `clamp(2.25rem, 4.2vw, 4.5rem)`.
- **Motion:** one moment above the fold (the fan) and one in the body (the Retro
  strip settling into print cards). Optional: the city photo swap. The typing effect
  is gone.
- **Images:** never generated. Empty slots are built, hidden in production, and
  listed as "needs from Zoe" (A1–A3, R1–R3, P1, N1, C1, F1, B1).

No longer in force (kept above for history):
- the 2026-12-06 correspondence direction: stamps, perforations, postcards,
  polaroids, the light neutral-50/100 page, claret at 5%, "Nav is paper, not glass";
- "don't centre everything" and "one motion moment per section" as worded. The
  recommendation in the hero-story entry to add a CLAUDE.md exception is superseded:
  CLAUDE.md now allows centred compositions and names the two motion moments;
- the three alternating "How it works" chapters;
- the Rex ledger and its typing overlay;
- the claret postmark;
- the Proof section.

Still in force:
- "italic means someone's voice": the Rex example prompts;
- labels only where they carry information;
- the conditional Georgia Pro loading;
- legacy tokens as aliases;
- the claims rules (Resy, OpenTable, group decide is coming soon);
- proof is real or absent;
- the hero-story engine (cached scroll offset, write-on-change, per-print inertia).

The 2026-07-30 rejection of the floating glass-pill nav is reversed. Glass is the app's
language now, and the nav pill always sits over content.

**2026-12-06 — Step 1 housekeeping (round 2)**
- Committed the round-1 state on a `redesign` branch.
- Deleted `.next/` (old Next.js cache) and `node_modules 2/` (an iCloud duplicate).
- Moved `publicimages/` (member photo originals, not referenced by the site) out of
  the repo.
- Added all three to `.gitignore`, plus `references/` (screenshots of other companies'
  sites: local reference only, kept out of git history).
- One dev server now, for this repo. The other one on 4321 was serving the old site
  from `~/logwebsite`.
- Fonts: `FontFaces.astro` already loads Georgia Pro if the WOFF2 files exist. It
  is waiting on the licensed files (F1).

**2026-12-06 — Steps 2–7 (round 2), decisions made while building**
- **Hero prints are uncaptioned.** The seven fan cards are hero photos, not places
  from `places.ts`, so a name and city under them would be invented. The print border
  carries the object; captions start in Vouched, where the places are real.
- **The final-CTA burst reuses the hero prints** (six at 1024 and up, four on mobile),
  so the page opens and closes on the same object.
- **Problem photo stand-in:** two friends at a pool table (`photos/100_0384.jpg`),
  until P1. It's a real team photo, warm and grainy, and reads as "a night out".
- **Seattle in Cities uses Pike Place at night,** not Toulouse Petite: that source is
  399px wide and falls apart at city-photo size. It has no "Place · City" chip, since
  it isn't one of the eight places.
- **Cities is dev-only** (`confirmed = false` in `src/data/cities.ts`) until C1.
- **"How it works" links to #vouched** until the three-up ships. `howHref` in
  `src/data/assets.ts` switches it to #how as soon as A1–A3 exist.
- **The container class is `.wrap`, not `.container`:** Tailwind 4 already ships a
  `container` utility with its own max-widths. Same rule as CLAUDE.md
  (`min(var(--page-max), 100% - 2 * var(--gutter))`), different name.
- **Slots gate at build time** on file existence (`public/app/*.png`): drop the
  screenshot in and rebuild; no code change.
- **Legacy colour aliases now point at dark roles** (bg → neutral-900, text →
  neutral-50, and so on), so pages not rebuilt from scratch (legal, partnerships) went
  dark without rewrites.
- **The fade-up-on-scroll reveals are gone.** The two motion moments are the only
  scroll motion; everything else is simply there.
- **The image service is noop,** so every image is pre-sized by hand (sRGB, 4:5 or
  4:3, 360/640/1080). Unsized originals cost partnerships 9.5s of LCP; pre-sized, it
  scores 97.
- **Removed:** Hero, HowItWorks, RecCard and Stamp components; the stamp PNGs; the
  `how/` roll and the jardin/forest hero sets; the round-1 problem derivatives. The
  photo libraries (`photos`, `photos2`, `gallery2`) and the source screenshots stay:
  they're originals.

**2026-12-06 — Round 3 is folded into round 4, never built on its own**
`redesign-round3.md` arrived after the round-2 build and was superseded by round 4
before any of it was built. What survives from it: the Liquid Glass recipe (§2, now for
controls only), lab-first prototypes, the motion-spec method (§5), the marquee and
rolling words, the hero's top-card flip. What doesn't: one black everywhere (now three
grounds), its section padding, glass on every pill regardless of layer, the Rex
notification rows and tiles, the cities segmented control, the final-CTA burst.

**2026-12-06 — Round 4 (`redesign-round4.md`): three grounds, glass frames, the app's stamp**
Zoe's review of the dark build: it felt flat and samey, the white borders glared, two
CTAs everywhere, Rex was a wall of text, Cities repeated Vouched.
- **Three grounds, each with a job:** green is Vouch speaking (hero, Rex), black is the
  stage for the product (01, Autolog, footer), paper is the friends' places as a
  magazine spread (02, network). Every section switches ground; bands stack as sheets
  with 40px rounded tops. The all-dark fallback goes to `/lab/grounds`; Zoe picks.
- **Why dark felt flat** (research in round 4 §1.1): Partiful's dark sections are flat
  black too, but each has one big bright object, huge type, and white sections for
  rest. Hence the depth recipe: a big focal object, ambient light from its own photo, a
  spotlight, grain, elevation by lightness.
- **Liquid Glass only on controls** (Apple's HIG: never in the content layer). Photo
  frames use a calm frosted material instead.
- **White print borders are out;** the photo card sits in a frosted frame like the
  app's feed card.
- **The app's stamp is back,** in its app form (white disc, green-900 type). Real
  names only; "Vouched" until Zoe supplies them.
- **One CTA:** "Download Vouch" → App Store. The waitlist modal is unmounted, kept.
- **"For businesses"** leaves the nav for the footer.
- **Autolog replaces Cities;** Rex becomes an iMessage scene plus an integrations dock;
  the final section shows the extended network.
- **Folios** ("04 — Rex") on a hairline rule give the magazine structure. Risk noted:
  numbered labels above every heading are a known template tell. Built as a running
  head across the band, not an eyebrow glued to each H2, to keep it editorial.

**2026-12-06 — Round 4, step 1: decisions made while building**
- **The CTA is one component** (`DownloadCta.astro`, label and URL in
  `src/data/links.ts`). It's a link, not a button: it goes somewhere.
- **Copy lands with its section.** The 01 and 02 strings describe objects that don't
  exist yet (the review card, the rolling slots), so the page keeps the interim
  "Where should we go?" and "Where your friends actually go." until step 3. copy.md
  lists those interim strings so nothing drifts silently. Hero, Rex and final-CTA copy
  is live now.
- **Meta description** follows the new statement and sub: "…actually go, and what they
  thought. Let Rex plan the rest."
- **The three-up has no slot in round 4's page,** but §0.4 still lists it. It stays as it
  is (hidden until A1–A3) with the new CTA, pending Zoe.
- **Scoped styles don't reach a child component's root** under Astro's default
  attribute strategy, so a parent styles a passed-in class through a local ancestor:
  `.nav-pill :global(.nav-cta)`.
- **Round 2 is snapshotted** in the scratchpad before round 4 started, so round-4 diffs
  can be reviewed on their own (nothing is committed yet).

**2026-12-06 — Round 4, step 2: grounds, depth, `/lab/grounds`**
- **The ground system lives in `global.css`:** `.ground` plus `--green`, `--black`,
  `--paper`, `--charcoal`, and `--flush` for the first band. A band sets the ink
  everything inside reads (`--ink`, `--ink-2`, `--ink-3`, `--rule`, `--raised`), and
  `.h2`, `.title`, `.lede`, `.label` read those with today's colours as fallback, so
  pages without grounds don't change.
- **Depth recipe as utilities:** spotlight and vignette are background layers on the
  dark grounds; grain is an inline SVG `feTurbulence` tile at 4.5% on dark grounds only
  (none on paper); `.focal` + `.ambient` for the blurred photo light; `.raised` for
  elevation; `.folio` for the running head.
- **Site-wide now:** H2 at `clamp(2.5rem, 5vw, 5.5rem)`, section padding
  `clamp(96px, 11vw, 176px)`. The homepage keeps its round-2 grounds and PNG grain until
  Zoe picks, then integrates.
- **The all-dark fallback, defined:** the two paper bands become a lifted charcoal sheet
  (neutral-800, grain, spotlight), not green and not a third black. Every section still
  switches ground, and green stays Vouch's voice only (hero, Rex).
- **The nav over paper,** found in the lab: the dark glass pill turns grey and its white
  links drop below 4.5:1. The lab switches it to a light frost with green-900 ink and a
  green-900 CTA while a paper band is under it. The real version comes with the glass
  controls in step 3, if Zoe keeps paper.
- **Lab pages** live in `src/lab/` and are injected at `/lab/<name>` by `astro dev`
  only (`astro.config.mjs`); production never builds them.
- **Comparison sheets:** `references/grounds-compare-1440.png` and `-375.png` (local,
  gitignored): three grounds on the left, all-dark on the right.
- **Full-page headless captures hang** with this many backdrop blurs; capture per
  section instead.

---

**2026-12-06 — Motion back in the lab: hero, Autolog, Rex thread, network**
Zoe on `/lab/grounds`: bring back the hero's photo animation; Autolog and Rex's
iMessage scene had no motion; the network looked AI-generated.
- **Hero:** HeroStory again (deal-in → scatter → statement → pile), now on the green
  ground with frosted §2.3 frames. The top card is Matcha House, so it can flip
  (§4.1) to show its name, city and stamp. Two cards carry the stamp from 820px up.
  The frames have no backdrop-filter, because seven moving blurred layers are too costly on
  phones and over flat green they look the same. This also changes the homepage hero.
- **Autolog** (`Autolog.astro`): scroll-scrubbed and pinned, hand-rolled FLIP with no GSAP
  (transforms only; the square grid crop is a counter-scaled 4:5 box). Beats:
  grid → sweep and pins → four labelled stacks → rate → swipe → stamp "Loved".
- **Rex** (`RexThread.astro`): the §4.5 thread over the repo bar photo, Partiful's
  composition. Timed loop with typing dots, a 3s hold, then a replay while on screen.
  Avatar is the quote mark on green until the dinosaur arrives.
- **Network** (`Network.astro`): the node graph is **rejected** (see Rejected).
  Replaced by Partiful's photo burst, adapted: headline and CTA in the centre, two
  rings of places rippling out. The near ring is your friends' places (large, named,
  stamped). The far ring is their friends' (smaller, unnamed). Distance is the
  degree, and arrival order says it too. Pointer nudge by depth. Departs from §4.6's
  hairlines and "You" circle.

**2026-12-07 — Zoe's five homepage edits (hero, pile, rating, Rex dock, network)**
- **Hero statement:** centred in the viewport while pinned, both ways. It's the
  hero's second headline now: Light, `clamp(2.25rem, min(4.5vw, 8svh), 4.5rem)`,
  22ch, balanced. The `8svh` cap is ours, so it doesn't crowd short laptops.
- **The pile:** about 1.4× bigger, and the whole pile scales, not only the top card,
  so it still reads as a pile. The statement and the pile can't both be centred and
  stacked on a 720px screen. So the statement holds the centre through the scatter,
  then lifts as the cards gather, just enough to centre statement and pile as one
  group under the nav. `size()` shrinks the pile when the screen is too short, so they
  never touch at 375×667 or 1280×720. On phones the scatter now stays below the
  statement.
- **Autolog rating:** Didn't like · Meh · Loved, left to right. The swipe still goes
  right and lands on Loved (the order now matches the gesture).
- **Rex's integrations** (`RexDock.astro`): the round-4 "wide dock" with words read as
  a menu, not as integrations. Now it's "Works with" over a hub. Rex is in the centre,
  larger, with his name under him, on the section's one green glow. Six equal chips,
  each named, are joined to him by neutral-50 15% hairlines. Wider screens put three
  chips on each side. Phones put three above and three below, because side columns
  left the middle spokes a few pixels long.
  - Rex is the app's own face (`log-v2/assets/rex/rex-face@3x.png` → `public/brand/rex.png`;
    the 96px one → `rex-96.png` for the thread avatar). The app (`rexFace.tsx`, Daniela)
    shows him with no circle or tint behind him, so the site doesn't either. The
    "glow" is the ground light, not a disc.
  - Hairlines are fine here even though "network lines as decoration" is banned,
    because these lines carry the meaning: each one is an app plugging into Rex.
  - App icons: official artwork only. A chip shows its icon when
    `public/integrations/<slug>.png` exists; until then it shows the name alone, never
    an empty frame.
- **Network:** no text on the cards. The names repeated the header's point and
  crowded it. The H2 is held to two lines (13ch). The near ring moved out to the
  corners, tablets get slightly smaller near cards, and the stage clears the running
  head by `clamp(56px, 6vw, 96px)`. Measured clearance: at least 34px from the folio
  and at least 29px from the headline text, from 375 to 2560.

**2026-12-07 — Round 5 (`redesign-round5.md`): shorter page, the map, real icons**
- **Order:** Hero (green) → Autolog (black) → Rex (green) → Network map (black) →
  Closing (paper) → Footer (black). Black and green alternate, and paper is kept for
  the closing only. That settles the paper-vs-all-dark question: `/lab/grounds` is
  deleted.
- **Removed:** 01 "Better than five stars" and 02 "Your friends' favorite [café]", with
  their components, data (`assets.ts`, `cities.ts`) and photos. The folios ("04 —
  Rex"), the running-head rules and anything else between sections are gone too. The
  stacked rounded tops are now the only separator. The nav reads "How it works" →
  `#autolog` and "Rex" → `#rex`. Over the paper closing, the nav turns light (green
  ink, solid CTA) so it stays readable.
- **Before round 5:** the whole tree is saved as `refs/backup/pre-round5` (commit
  74e81c9, on no branch). `git checkout refs/backup/pre-round5 -- <path>` brings back
  any deleted file.
- **Rex's icons:** the real app icons from `public/integrations/` (unmodified; the page
  loads 168px copies) with the iOS mask (22.37%, a 1px neutral-50 10% inner hairline),
  52px on phones and 56px wider. Names sit on the side away from Rex: outside each
  column on wider screens, above the top row and below the bottom row on phones. That
  way no hairline crosses a name. "Photos" is now "Google Photos". The round-4
  notification is back: every 3s one icon magnifies (spring), its hairline lights and
  a glass card from Rex rises under the dock. Hover, focus, tap or the arrow keys pick
  an icon and hold the cycle for 8s. Screen readers hear a change only when the person
  picks one. Reduced motion: no cycle, no rise. Two notifications were changed to stay
  inside the claims (OpenTable, iMessage), see copy.md.
- **Network map** (`NetworkMap.astro`, built on `/lab/network` first):
  - **The land:** an Equal Earth dot map made at build time (`scripts/build-world-dots.mjs`,
    d3-geo + world-atlas 110m). It's 3,972 dots, rotated 10° and fitted to the land, so
    the Pacific doesn't leave the left side empty. Antarctica is cut at 56°S. It's
    drawn as one SVG path used as a CSS mask, and the projection is saved next to it
    so pins land on the same dots. It's 1440×670 (about 47% as tall as wide, not the
    md's ~55%): the extra height was empty ocean.
  - **Arcs** bow north. Your friends' are a solid green-300 line at 1.25px; their
    friends' are dashed neutral-50 at 35%. Both draw in with `pathLength` + dashoffset
    in CSS. The dashed ones draw through a mask. We used CSS, not GSAP: it's one
    transition per arc with a stagger, and it needs no library on this page.
  - **Pins:** "You" (the only label) in New York, friends, their friends, and the eight
    places as photo buttons. The friends' cities (Chicago, London; Honolulu, São Paulo,
    Cape Town) are an illustration, picked to spread the pins so they don't crowd, until
    Zoe gives real members (§7). Text labels on the friends collided, so the toggle's
    line swatches are the key instead.
  - **The toggle** is glass and starts on "Your friends". About 4s after the map enters,
    it switches once to "Their friends", unless the person has already touched it.
    Reduced motion: both layers, drawn, from the start.
  - **Cards:** hover, tap or focus a place to see a glass photo card (about 220px) with
    the stamp. Esc, a click outside or leaving the section closes it, and the arrow
    keys walk the places. On phones the map is 980px wide and pans with scroll-snap,
    starting on the Americas with Hawaii in view. Places are 36px targets, and the
    card is a bottom sheet with a 44px close button. The place `<li>`s are centred
    with margins, not `translate`, because a transform would trap the fixed sheet.
- **Closing:** four stamped, text-free cards only (the far ring is gone), none near the
  headline, around "Have you vouched for it yet?" and the green-900 CTA.

**2026-12-07 — Round 6 (Zoe's edits after round 5, and her map brief)**
- **Hero card back:** "3+ friends loved" in small text under "Café · New York". The
  number is Zoe's; CONFIRM it before launch.
- **Autolog:** Santa Paula Punch Bowls (the example on the live site) replaces Matcha
  House, so Matcha only appears in the hero. The photo count ("4 photos") is gone. The
  swiped stack is Museo Anahuacalli. Its three under-photos are repo stand-ins
  (waterfalls, an overlook); CONFIRM they're the same hike.
- **Rex:** the bubbles and the dock sit side by side only from 1280px; below that they
  stack (at 1024 they overlapped). "Coming soon: decide as a group" is off the page;
  the claims rule still holds.
- **Closing stamps:** the app's ratings instead of four "Vouched": two Loved (green-500,
  neutral-50 ink, 6.5:1), one Meh (amber-500 `#C7900A` from log-v2's theme, neutral-900
  ink, 6.3:1; white on amber was 2.8:1), one Didn't like (claret-500, the app's "Don't",
  neutral-50 ink, 11:1). Claret is back for this one stamp only. The thumbprint stays
  retired.
- **The network map, rebuilt from scratch** ("the map looks very AI generated"). Built on
  `/lab/network`, then swapped into the homepage:
  - **Base:** MapLibre GL, no tiles, no keys, no basemap text. Natural Earth 50m land
    and coast, 110m borders, a 30° graticule, in `public/map/world.json` (1.9 MB, 650
    KB gzipped, fetched only when the section is a viewport away). Water neutral-900,
    land neutral-800, coast neutral-500, borders neutral-600 at 60%. Three land rings
    cross 180° (Chukotka, Wrangel, Fiji); the build script unwraps them, or MapLibre
    draws a band across the world. MapLibre's own CSS is linked by URL at load time:
    Astro drops CSS imported dynamically from a client script, which broke the map in
    the production build only.
  - **Poster:** `public/map/poster-wide.jpg` (1600×900) and `poster-tall.jpg` (750×938),
    captured from `/lab/network?poster`. Re-capture them if the style or framing
    changes.
  - **Data:** `src/data/network-example.ts`, 395 real places in 64 cities: 48 friends,
    262 friends of friends, 85 locals. Zoe asked (Dec 7) for friends' photo pins over
    Tokyo, Sydney and Cape Town. The repo has no photo from any of the three (checked by
    GPS and by eye), so they're Sensō-ji, the Opera House and Table Mountain as friend
    places, and the component turns a "photo" place into a dot when its file is
    missing. They become photo boxes when Zoe's photos are in `public/network/`. No names. 20 photo pins, each a repo photo
    checked by eye to show that place (not the ~30 in the brief: there aren't 30
    honest ones). Matcha House, Normal NYC and Zorina's coordinates are approximate.
  - **Pins:** HTML markers driven by MapLibre's clustering, one source per layer.
    Photo pins (44px in a glass rim with a tail; friends get a green-300 ring, theirs a
    dashed one), dots otherwise, clusters as the top photo plus a count or a count
    disc. Locals carry a match % chip. Photo pins stack above discs.
  - **Story:** CSS sticky plus scroll progress, not GSAP ScrollTrigger: it's how the
    hero and Autolog already pin, and GSAP isn't installed. Three beats over ~220vh:
    friends pop in by distance from You, their friends bloom out from friends' cities
    (friends dim to 70%), locals ring once. A glass counter ticks.
  - **Phones:** the world doesn't fit a 4:5 frame (the latitude bounds cap it at
    ~200° of longitude), so the camera follows the story: friends' half (Americas +
    Europe) → the Atlantic → east to Asia and Africa, where the locals are.
  - **Zoom:** max 7, as the brief says. I tried 11 so city pins could separate, but the
    50m coastline turns into blobs past 7. Clusters still grouped at 7 fan out around
    their point when tapped.
  - **Card:** 260px glass, above the pin, else beside it, else below; a bottom sheet
    on phones. A friend of a friend's card draws the one dashed line, from You.
  - **Deleted:** `scripts/build-world-dots.mjs`, `src/assets/network/` (the dot SVG and
    projection), `src/data/network.ts`, d3-geo. Copies are in the session scratchpad
    until Zoe signs off.

**2026-12-07 — Round 7: new copy, and a phone pass (Zoe)**
- **Copy:** new hero (H1, sub, statement), Autolog header and line, network header and
  line, "your extended network" in the map counter. "Matcha House" is now "Cha Cha
  Matcha" everywhere (its map pin moved to the real one on Broome St). Removed: the
  city chips and the fly-to under the map, the map caption ("An example network…"),
  and the closing line. With the caption gone nothing marks the map's data as an
  example (CONFIRM in copy.md).
- **Phones only (laptop and tablet untouched, checked at 768–2560):**
  - Hero H1 sizes to the screen below 480px (10.6vw) so "Know where to go," holds one
    line; at 48px it broke before "go,".
  - Autolog: on narrow stages the stacked photos are square, not 4:5, and the stage
    reaches 12px from the screen edges, so the four place cards read wide, not long.
  - Rex: the photo sits 32px under the header (was ~120px). Older bubbles scroll up
    and fade at the photo's top, like a real chat, instead of rising into the header.
    Reduced motion still shows the whole thread, with room above.
  - Map: the counter and the legend leave the map on phones (above and below it, plain
    text, no glass); on wider screens they still float on it. The map is shorter on
    short phones so the pinned stage fits.
  - Closing: bigger cards (9.5rem, max 40vw) on a shorter stage, so it fits one screen.

## Open questions

- **Paper or all-dark:** `/lab/grounds`, Zoe's call before step 3.
- **Can anyone download?** Every CTA now goes to the App Store. If the app still needs
  an invite code, the site sends people to a locked door (round 4 §7.6).
- **Claims round 4 stretches** (all CONFIRM in copy.md): OpenTable "Got you a table"
  (OpenTable only opens a link today); "Added to your calendar" (the claims table only
  reads the calendar); texting Rex over iMessage; "Rex learns what you actually like";
  how Rex uses Gmail.
- **Names in demos:** §2.4 says real names only, but §4.2, §4.5 and §4.6 script Maya,
  Jules and Dani. Stamps and chips follow §2.4 ("Vouched" only until N1). The iMessage
  thread is Zoe's scripted demo; whether "Maya" stays is her call.
- **Copying Partiful's hero for Rex's iMessage scene:** Zoe asked for it, against the
  references rule. The audience knows partiful.com; a recognisable copy may read as
  derivative. Build it, then judge it on `/lab/rex`.
- **"How it works" target** once the sections are rebuilt: proposal, the 01 section.
- **The three-up:** no slot in round 4's page. Keep, place, or drop?
- **The hero's top-card flip** shows place, city and stamp, so that card must be a
  `places.ts` photo; the current top card (the forest) isn't one.
- **Nav glass over paper:** Liquid Glass over flat paper is invisible. Options: the
  regular (frosted) variant with a paper tint while over paper bands, or solid.
- **Partnerships form:** the contact form only simulates success; it isn't wired to
  anything. Pre-existing. Needs a backend or a mailto.
- **"Real places":** confirm the eight places really are vouched in the app.
- **Contrast:** neutral-500 fails on paper (3.78:1) and on neutral-900 below 24px
  (4.18:1); labels use neutral-600 on paper and neutral-400 on dark.

Settled in round 4: B1 (the app's stamp is back, in its own form); the app's sans
(only inside iMessage bubbles); "Text the group", "A day or a trip" and "campus by
campus" (their tiles, rows and section are being replaced).

---

## Rejected

**2026-12-07 — The dot-matrix world map (round 5)**
Zoe: "looks very AI generated". Dots on Equal Earth with neon-ish arcs read as a stock
"global network" graphic. Replaced by a real, quiet map (see Round 6). Don't bring back
dot-matrix land, decorative arcs, particles or a globe.

**2026-07-30 — Cream background + travel photography as primary visual language**
Read as a generic "AI-generated warm lifestyle site" and fought the everyday-app
positioning. Replaced with white background + typographic/mockup-driven design (see
locked decisions above).

**2026-07-30 — Floating glass-pill nav**
Too heavy/decorative for every page load; competed with the one signature glass moment
instead of supporting it. Replaced with a flat, hairline-bordered nav.

**2026-12-06 — The correspondence motif (stamps, postcards, polaroids, perforations)**
In practice it became tilted paper on every section. It read as decoration, not
identity, and the claret stamps fought the photos. Replaced by one object, the print
card.

**2026-12-06 — A second hero (the full-bleed window and glass postcard after the fan)**
Two heroes in a row. Zoe: keep the first and go straight into the body.

**2026-12-06 — The Rex ledger with typing animation**
Ten rows of italic quotes read as a spec sheet, and the typing froze mid-sentence. It's
replaced by three alternating rows with real screenshots, plus four small tiles. The
ten rows stay in copy.md as the claims reference.

**2026-12-06 — The light neutral-50 page**
Flat, with no depth, and it no longer matches the app, which is going dark.

**2026-12-06 — White print borders on the dark page (round 2)**
On dark, the white borders glared and pulled the eye off the photos. Replaced by the
frosted glass frame (round 4 §2.3).

**2026-12-06 — Two CTAs everywhere ("Request an invite" + "Already have a code?")**
Diluted the one job. Now "Download Vouch" only.

**2026-12-06 — Cities ("Wherever your friends are")**
Showed the same photos as the Vouched strip, one more time. Replaced by Autolog.

**2026-12-06 — Rex as feature rows + "More Rex can do" tiles**
A wall of text. Replaced by the iMessage scene and the integrations dock, ≤ 25 words of
copy.

**2026-12-06 — One black everywhere (round 3 §0.1)**
Fixed the seams but left every dark band looking the same. Replaced by three grounds
with jobs, and the depth recipe.

**2026-12-06 — Network as a node graph (round 4 §4.6 as written)**
Cards on hairlines around a "You" circle, with line labels. Zoe: "looks very AI
generated". A diagram of a network is the default way to draw one. Replaced by two
rings of photo cards around the CTA, where size and distance carry the degree.

*(add as we go — what we tried, and the specific reason it didn't work)*

---

## Reference notes

- `reference 1 (Log's current site)` — pulling: content/positioning only (existing IA:
  Home/Places/Universities/Contact/Download; the Discover/Share/Experience triad; the
  "recent recs" social-proof pattern; CTA language). Explicitly NOT pulling layout,
  color, or type treatment from this one.
- `reference 2 (Offseason — waitlist/home)` — pulling: type treatment (serif italic
  mixed into a sans headline for a single emphasis word), tracked uppercase micro-labels,
  generous whitespace, restraint.
- `reference 3 (Offseason — partnerships)` — pulling: editorial pacing via thin hairline
  dividers between numbered sections, dark-section contrast anchor (near-black block
  against the light page) for a CTA/contact moment, confident large-serif section
  openers with italic accents.
