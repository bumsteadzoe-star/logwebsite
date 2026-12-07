# Site copy — source of truth

Every string on the site lives here first. Edit here, then reflect into components.
Homepage copy follows `redesign-round5.md` (Dec 7 2026), then `redesign-round4.md`
§4–§5, which override round 3 and `redesign-fixes.md`. Voice rules are in CLAUDE.md:
short, declarative, warm, a little dry; sentence case; no exclamation points, no
intensifiers; say what the person gets; claim nothing beyond the Rex claims table as
live.

**CONFIRM** marks a string that needs Zoe before it ships. **Hidden until …** marks a
section that is built but kept out of production until its real asset exists.

Page order (round 5 §1): Hero (green) → Autolog (black) → Rex (green) → Network map
(black) → Closing (paper) → Footer (black). No folios or rules between sections.

---

## Meta

Derived from the hero copy (round 4 has no meta strings). CONFIRM.

**Page title:** Vouch — Be in the know
**Meta description:** Honest opinions on everywhere you and your friends have been. Every place matched to you. Let Rex plan the rest.

---

## The one CTA

**Every CTA:** Download Vouch → https://apps.apple.com/us/app/vouch-trusted-discovery/id6763411702

No secondary line under it. CONFIRM the app downloads without an invite code
(round 4 §7.6); if it doesn't, every CTA leads to a locked door.

Retired everywhere: "Request an invite" · "Already have a code? Download on the App
Store." · "Vouch is invite-only while we grow city by city."

---

## Nav

Quote-mark logo + "Vouch" (links home) · How it works (→ #autolog) · Rex (→ #rex) ·
Download Vouch

"For businesses" is in the footer only.

---

## Hero (green)

- **H1:** Be in the know. (Zoe, Dec 7)
- **Sub:** Every place matched to you. Let Rex plan the rest.
- **CTA:** Download Vouch
- **Statement** (text only, revealed word by word while the cards scatter): Know where
  to go, from people you trust.
- **Card fan:** glass-framed photo cards. The top card flips to show place, city,
  a small line "3+ friends loved" (Zoe, Dec 7; CONFIRM the number) and the stamp: that card has to be a photo from `src/data/places.ts`, since we don't hold
  place names for the other hero photos.

---

## Places

The eight real places (CONFIRM names; data lives once in `src/data/places.ts`). Used
by the hero's top card, the network map and the closing cards.

| Photo (`src/assets/gallery2/`) | Place | Category | City |
| --- | --- | --- | --- |
| `matcha.jpg` | Cha Cha Matcha (was "Matcha House"; Zoe, Dec 7) | Café | New York, NY |
| `thrift.jpg` | Normal NYC | Shopping | New York, NY |
| `nails.jpg` | Zorina Nail Studio | Beauty | San Francisco, CA |
| `dinner2.jpg` | Toulouse Petite | Dinner | Seattle, WA |
| `punchbowl.jpg` | Santa Paula Punch Bowls | Hike | Los Angeles, CA |
| `museum.jpg` | Museo Anahuacalli | Museum | Mexico City |
| `jardin2.jpg` | Jardin du Luxembourg | Park | Paris |
| `dog2.jpg` | Vzorkovna Club | Nightlife | Prague |

---

## Autolog (black) · #autolog

- **H2:** Record your life from the photos you've taken.
- **Line:** Vouch finds the places in your photos, you swipe to tell your friends what you really thought.
- **Stage labels:** "November" (camera-roll header) · each stack: place, city (no photo
  count, Zoe Dec 7) · rating buttons, left to right: Didn't like · Meh · Loved (the
  swipe goes right, onto Loved) · stamp: "Loved"
- **Photos:** placeholders from Zoe's computer, approved by her before deploy
  (`references/autolog-picks.png`). Place names inferred from folders or EXIF, or
  reused from `places.ts` and marked for Zoe to correct.
- **On the page now (CONFIRM):** repo photos, not yet from Zoe's computer. Four stacks
  reuse `places.ts` names, and each top card is that place's own photo. The three
  photos under each are stand-ins of the same kind, so the grouping is wrong until Zoe
  corrects it. Museo Anahuacalli is the stack that gets swiped (Zoe, Dec 7); Matcha
  House is not reused here (it's the hero's card):
  - Santa Paula Punch Bowls · Los Angeles: a waterfall, the falls, an overlook (stand-ins
    from the repo; CONFIRM they're the same hike)
  - Normal NYC · New York: a shop, records, a market stall
  - Jardin du Luxembourg · Paris: a courtyard, Monet, the booksellers
  - Museo Anahuacalli · Mexico City: the blue house, tacos, a street

---

## Rex (green) · #rex

- **H2:** Your best-informed friend.
- **Line:** Rex learns what you actually like. Text him like a friend, or ask in the app.
  CONFIRM two claims the claims table doesn't cover yet: that Rex learns your
  preferences, and that you can text Rex over iMessage.

**Text Rex (iMessage thread)**, one bubble at a time, typing dots before each Rex reply:

1. You: where should we go tonight? 4 of us, west village
2. Rex: Employees Only. Pablo and 2 other friends loved it.
3. Rex: They said you can walk in, but a reservation is better on a Friday night.
4. Rex: It's 85% matched to all of you. Do you want the 9:15 reservation?
5. You: yes book it
6. Rex: Booked with Resy. Added to all your calendars.
   ("Delivered" under the last blue bubble before it.)

(Zoe, Dec 7.)

- The 85% is the app's match score. Zoe asked for it here, on this one message only.
- "Pablo" is Zoe's choice for the demo's friend.
- CONFIRM "matched to all of you": a match score for the whole group. Deciding as a
  group is coming soon, not live; check this doesn't claim it.
- CONFIRM "Added to all your calendars": the claims table has Rex reading your
  calendar, not writing to it, and this writes to everyone's.
- Employees Only (West Village), Zoe's pick, Dec 7. CONFIRM it books through Resy, since
  the thread says "Booked with Resy".

**Rex's dock** (live integrations only; Rex in the centre slot):
Resy · OpenTable · iMessage · Rex · Gmail · Google Calendar · Photos

| Icon | Notification (Rex's voice) |
| --- | --- |
| Resy | Booked. Via Carota, Friday 8:15, 4 people. |
| OpenTable | Lilia's on OpenTable. Want the link? |
| iMessage | Drafted the plan for the group chat. Send it? |
| Gmail | Saw your Carbone confirmation. It's in your plans. |
| Google Calendar | You're free Thursday. Dinner with Dani? |
| Google Photos | Logged 3 new places from last weekend. |

- OpenTable: round 4 had "Got you a table at Lilia, 7:30.", a booking Rex can't make
  (OpenTable only opens a link). The line above stays inside the claims. CONFIRM.
- iMessage: round 4 had "Text me anytime: where should we go tonight?", which claims
  texting Rex over iMessage (not in the claims table). The line above is the live
  "drafts the message for you to send". CONFIRM.
- CONFIRM Gmail: how Rex uses it (round 4 §7.3).
- Not shown as integrations: Uber, DoorDash, Weather, Maps.

### Claims table (not shown on the page)

What Rex does live today. Everything the site says about Rex must fit inside this.

| You say | Rex does |
| --- | --- |
| "Cheap lunch near me, open now" | Three picks friends vouched for, on a map, with walk time and price |
| "Lilia or Misi?" | Compares them, with what your friends said about each |
| "Book Friday, 4 people, 8pm" | Checks the table and reserves through Resy |
| "Watch for a table at Via Carota" | Watches a full restaurant and pings you when one opens |
| "When am I free for dinner this week?" | Reads your calendar and finds the night |
| "Plan Saturday in Madrid" | A day stop by stop, with walk times |
| "It's raining, somewhere cozy?" | Plans around the weather |
| "Text Dani the plan" | Drafts the message for you to send |
| "Remind me Monday at 9 to book" | Sets the reminder |
| "Just went to Dhamaka" | Logs the visit for you |

Rules: do not claim anything beyond this table as live. OpenTable only opens a link
today; say "reserve through Resy", not "book anywhere". Deciding as a group is coming
soon, not live. The CONFIRMs above are where round 4's copy went past this table.

---

## Network map (black) · #network

- **H2:** Even when no one you know has been.
- **Line:** Tap into your friends of friends, locals, and experts who share your taste.
- **Toggle:** Friends · Their friends · Locals like you
- **Counter:** "48 places · from your friends" → "310 places · your extended
  network" → adds "+ 85 taste-matched locals". Numbers are the example data's own counts.
- **Legend:** Friends · Their friends · Locals like you (with a "92%" chip)
- **City chips:** removed (Zoe, Dec 7). Those six cities still get a label at world zoom.
- **Pins:** "You" (New York). No names anywhere: "A friend", "A friend of a friend",
  locals by role (a chef, a bartender, a gallerist…).
- **Card, relationship line:** friends "A friend went here" (with the "Went here"
  stamp) · friends of friends "Via a friend" (dashed line from You) · locals
  "<Role> · <City> · 92% taste match" (with a ring meter).
- **Pin buttons (screen readers):** "<Place>, <City>. A friend went here." · "… Via a
  friend." · "… <Role> · <City> · 92% taste match." Clusters: "12 places from their
  friends. Zoom in."
- **Data:** `src/data/network-example.ts`, 395 real places in 64 cities. Friends' photo
  pins in Tokyo (Sensō-ji), Sydney (Opera House) and Cape Town (Table Mountain), Zoe
  Dec 7: NEEDS a real photo of each from Zoe; until then they're friend dots. The layers and
  the match percentages are an illustration. Zoe removed the caption that said so
  (Dec 7), so nothing on the page marks it as an example now. CONFIRM that's OK: the
  counter's numbers (48, 310, 85) could read as real stats.
- CONFIRM: "locals who share your taste" and the match % describe a live feature. If
  taste-matched locals aren't live, the third layer and the line need a "coming soon"
  or need to go.

---

## Closing (paper) · #download

- **H2:** Have you vouched for it yet?
- **CTA:** Download Vouch (solid green-900 pill on paper)
- **Cards:** four stamped photo cards, no text. The stamps are the app's ratings (Zoe,
  Dec 7): two "Loved" (green), one "Meh" (amber), one "Didn't like" (claret). Screen
  readers hear "A friend's rating: Loved." etc.

---

## Footer (black)

**Row 1:** quote-mark logo + "Vouch" · How it works · Rex · For businesses · Privacy · Terms · TikTok, Instagram, LinkedIn · explore@get-vouch.com
**Row 2:** Your friends know best. · © {year} Log Social, LLC
**Optional:** the official "Download on the App Store" badge (Apple's artwork, used per
Apple's guidelines).

---

## Removed in round 5

Kept here so they don't creep back in:
- 01 "Better than five stars." with "Not strangers' reviews. Your friends' places, and
  what they really thought." and the stranger review card.
- 02 "Your friends' favorite [café] in [New York]." with its rolling pairs and marquee.
- Every section folio ("01 — Your friends" … "05 — Your network") and the rules
  between sections.
- The closing's network of cards with "Friend" / "Friend of a friend" line labels.
- The interim Problem, Vouched, Cities and Three-up strings.

## Removed in round 4

- Every "Request an invite", the "Already have a code? Download on the App Store." line
  and "Vouch is invite-only while we grow city by city."
- "Rex, your planner, gets you the table." under the hero statement, and the photo chip
  inside the statement.
- "For businesses" in the nav.
- Rex: "Your friend who already knows. And books." and its body; the three feature rows
  and the "More Rex can do" tiles.
- Cities: "Wherever your friends are."

## Removed in round 2

- The second hero: "Go where your friends go." on a glass postcard with "Invite only / Now in beta".
- "THE PROBLEM" and "MEET REX" labels.
- "Every good rec gets lost." as a headline, with the long body.
- The three How it works chapters, including "Rex turns it into a plan.", the Maya note ("Do the Apollo and Sant Ambroeus combo."), the "Jardin du Luxembourg / Paris" roll tag, the "What Rex can do" link and the "Friday, 8pm. Table for four." polaroid caption.
- The 10-row Rex ledger on the page (kept above as the claims table) and the claret "Coming soon" postmark.
- The Proof section.

---

## Carried over unchanged

Copied verbatim from the live components so they stay documented.

### Waitlist modal (not mounted since round 4)

No CTA opens it any more (round 4 §0.4). The file stays in `src/components` until Zoe
decides. The legal pages still describe the waitlist and its SMS programme.

- **Headline:** Always be in the know.
- **Body:** Sign up for early access.
- **Fields:** Your name / Phone number (country-code selector, US default) / What city do you live in?
- **SMS consent:** I agree to receive SMS messages from Vouch at the phone number provided. Message & data rates may apply. Reply STOP to unsubscribe. Privacy Policy and Terms of Service.
- **Submit:** Get on the list →
- **Error:** Something went wrong. Try again in a moment.
- **Referral headline:** You're on the list!
- **Referral body:** Want in first? Refer 2 friends with great taste.
- **Referral buttons:** Send to friend 1 / Send to friend 2 → Sent; progress "1/2 done", then "We moved you up the list!"
- **SMS referral message:** "You have great taste! Sign up for Vouch, know where to go and what to do based on what you and your network love: {link}"

### Partnerships page (/partnerships)

One centred view on green (Zoe, Dec 7). Everything else that was here is retired.

- **H1:** Contact us!
- **Email (link):** explore@get-vouch.com
- **Line:** To learn more about how we help businesses.
