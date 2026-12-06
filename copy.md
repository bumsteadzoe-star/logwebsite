# Site copy — source of truth

Every string on the site lives here first. Edit here, then reflect into components.
Homepage copy follows `redesign-fixes.md` §4 and §6 (round 2, Dec 6 2026), built on
`redesign-brief.md` §4. Voice rules are in CLAUDE.md: short, declarative, warm, a
little dry; sentence case; no exclamation points, no intensifiers; say what the person
gets; claim nothing beyond the Rex claims table as live.

**CONFIRM** marks a string that needs Zoe before it ships. **Hidden until …** marks a
section that is built but kept out of production until its real asset exists.

---

## Meta

Derived from the hero copy below (the brief has no meta strings). Confirm.

**Page title:** Vouch — The places your people swear by
**Meta description:** Vouch shows you where the people you trust actually go and what they thought. Rex, your planner, gets you the table.

---

## Nav

Quote-mark logo + "Vouch" (links home) · How it works (→ #how) · Rex (→ #rex) · For businesses (→ /partnerships) · Request an invite

---

## Hero

A short scroll story: the opening screen, then the statement while the prints
scatter, then the pile. One hero only.

**Opening screen:**
- H1: The places your people swear by.
- CTA: Request an invite
- Under CTA (small): Already have a code? Download on the App Store.

**Statement (revealed word by word, with a small photo after "where"):**
- Vouch shows you where the people you trust actually go and what they thought.
- Rex, your planner, gets you the table. (smaller, underneath)

---

## Problem

No section label.

**H2:** Where should we go?
**Body:** Every good rec gets lost in screenshots, saved Reels and voice memos. Then Friday comes and nobody knows.

**Chat bubbles over the photo, in order** (lowercase on purpose: it's the group chat):
1. where should we go friday
2. idk anywhere is fine
3. ok not there tho

**Behind the photo:** real screenshots from `src/assets/problem` (Notes list, saved Reel, Maps guide). No added text.

---

## How it works (three-up)

**Hidden until** app screens A1–A3 exist (`redesign-fixes.md` §7b).

**Label:** How it works
**H2:** One app. Everyone's places.
**Body:** Where your friends go, what you've been to, and someone to book it.

1. **See where friends go** — Every place has a face and their words behind it.
2. **Your camera roll logs it** — Vouch finds the places in your photos. Swipe to rate.
3. **Ask Rex** — Three picks your friends love, and the table booked.

**CTA under the row:** Request an invite

---

## Vouched (real places as print cards)

No section label.

**H2:** Where your friends actually go.
**Body:** Real places, vouched by real members.
CONFIRM: these eight places are vouched in the app by real members. If not, this line changes.

**Print card:**
- Left: place name; underneath, in small caps: category · city
- Right: member first name and date. Only once Zoe supplies them, with permission (N1). Until then the right side is empty: no invented names.

**Places** (CONFIRM names; data lives once in `src/data/places.ts`):

| Photo (`src/assets/gallery2/`) | Place | Category | City |
| --- | --- | --- | --- |
| `matcha.jpg` | Matcha House | Café | New York, NY |
| `thrift.jpg` | Normal NYC | Shopping | New York, NY |
| `nails.jpg` | Zorina Nail Studio | Beauty | San Francisco, CA |
| `dinner2.jpg` | Toulouse Petite | Dinner | Seattle, WA |
| `punchbowl.jpg` | Santa Paula Punch Bowls | Hike | Los Angeles, CA |
| `museum.jpg` | Museo Anahuacalli | Museum | Mexico City |
| `jardin2.jpg` | Jardin du Luxembourg | Park | Paris |
| `dog2.jpg` | Vzorkovna Club | Nightlife | Prague |

---

## Rex

**Label:** Rex
**H2:** Your friend who already knows. And books.
**Body:** Rex knows where your friends go, what you've saved and when you're free. Ask like you'd text a friend.

**Rows** (each hidden until its real screenshot exists; each row's button: Request an invite):
1. **Book the table** — Checks the table and reserves through Resy. (R1)
2. **Watch a full spot** — Ask Rex to watch a booked-up restaurant. He'll ping you when a table opens. (R2)
3. **Plan the whole day** — A day or a trip stop by stop, with walk times between. (R3)
   CONFIRM "or a trip": the claims table below only covers planning a day.

**More Rex can do** (title, then the example prompt in italic):
- **Your calendar** — "When am I free for dinner?"
- **The weather** — "It's raining, somewhere cozy?"
- **Text the group** — "Send Dani the plan."
- **Reminders** — "Remind me Monday at 9 to book."

**Coming-soon line:** Coming soon: decide as a group.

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

Rules: do not claim anything beyond this table as live. OpenTable only opens a link today; say "reserve through Resy", not "book anywhere". Deciding as a group is coming soon, not live.

---

## Cities

CONFIRM the list before this ships (C1).

**H2:** Wherever your friends are.
**Body:** Vouch is growing city by city, and campus by campus.
CONFIRM "and campus by campus": keep it only if campuses are live.

**Cities with photos already in the repo (Zoe picks which to show):** New York · Los Angeles · Mexico City · Paris · San Francisco · Seattle · Prague
**Campuses, if live:** Stanford · Virginia Tech

---

## Final CTA

**H2:** Have you vouched for it yet?
**Body:** Vouch is invite-only while we grow city by city.
**CTA:** Request an invite
**Under CTA (small):** Already have a code? Download on the App Store.

---

## Footer

**Row 1:** quote-mark logo + "Vouch" · How it works · Rex · For businesses · Privacy · Terms · TikTok, Instagram, LinkedIn · explore@get-vouch.com
**Row 2:** Your friends know best. · © {year} Log Social, LLC

---

## Removed in round 2

Kept here so they don't creep back in:
- The second hero: "Go where your friends go." on a glass postcard with "Invite only / Now in beta".
- "THE PROBLEM" and "MEET REX" labels.
- "Every good rec gets lost." as a headline, with the long body.
- The three How it works chapters, including "Rex turns it into a plan.", the Maya note ("Do the Apollo and Sant Ambroeus combo."), the "Jardin du Luxembourg / Paris" roll tag, the "What Rex can do" link and the "Friday, 8pm. Table for four." polaroid caption.
- The 10-row Rex ledger on the page (kept above as the claims table) and the claret "Coming soon" postmark.
- The Proof section. Real vouches now live on the print cards, once names are supplied.

---

## Carried over unchanged

The brief keeps these surfaces as they are (§7). Their strings are copied here
verbatim from the live components so they stay documented. Not rewritten in this pass.

### Waitlist modal (opened by every "Request an invite")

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

Note: the referral strings have exclamation points and "your network", which the new
voice rules out. Left as-is because the brief keeps this flow; flag for a later pass.

### Partnerships page (/partnerships)

- **Eyebrow:** FOR BUSINESSES & UNIVERSITIES
- **Headline:** Partnering with the places people already *love*.
- **01 / Businesses:** Get found by people who were already coming. — When someone's friend has already logged your place, Vouch can surface it at the right moment. Partnership tools for offers and booking are in development.
- **02 / Universities:** Where one class builds a shared map. — Universities are where taste spreads fastest. Vouch gives incoming and current students a living map of a place, built by the students who already know it.
- **Contact label:** Let's talk
- **Contact headline:** Tell us about your business or school.
- **Fields:** Name / Organization / Email / Message — **Submit:** Send
