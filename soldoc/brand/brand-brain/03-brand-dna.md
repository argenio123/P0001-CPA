# BaseCamp CamSur Brand Brain — 03 Brand DNA

Knowledge file for the **BaseCamp CamSur Brand Brain**. Written 2026-12-02. Read `soldoc/brand/brand-brain/04-the-basecamp-system.md` first: where this file and the system file disagree on what the product is, the system file wins. Owner corrections in brain.json → corrections beat both (brain.json not created yet; none recorded).

BaseCamp is **pre-launch**: no members, coaches, reviews, real facility photos or opening date exist. The owner approved the exact existing price list on 2026-12-02, including the founding terms in `brain.json` corrections R1–R2. No owner-written positioning statement exists, so every DNA line below is still **PROPOSED** (drafted by Claude, owner to approve) and sits beside the sourced line it is built from.

Source keys:
[GOV27] `soldoc/BaseCamp-Governor-Briefing-27Nov-updated.pdf` (plan and calendar authority) ·
[GOV26] `soldoc/BaseCamp-Governor-Briefing.pdf` (only source for the before/at/after-opening sequence and measures of success) ·
[PROG] `soldoc/BaseCamp-Progress-Report.pdf` ·
[COMB] `soldoc/BaseCamp-Combined-Reports.pdf` (top-10 site benchmark, "Market: path to 10" p.23) · Superseded on scores and progress by [PROG] and [BENCH].
[BENCH] `soldoc/brand/brand-brain/_sources/2026-12-01-site-benchmark-report.json` (1 Dec 2026: market, competitors, reference, decisions) ·
[CONTENT] `basecamp_FE/src/content/defaults.ts` (claims authority; each item's `availability` flag wins over page copy) ·
[ABOUT] `basecamp_FE/src/data/about.ts` · [BRAND] `basecamp_FE/src/data/brand.ts` · [VISIT] `basecamp_FE/src/data/visit.ts` · [HOME] `basecamp_FE/src/app/page.tsx`.
Site files are read from the `dev` branch (`git -C basecamp_FE show dev:<path>`, tip 87a83c7). Text extracts used: scratch `brain-src/` folder (outside the repo).

## The Brand DNA in six lines — status: PROPOSED (owner to approve)

1. **WHO WE HELP**: We help local athletes and beginners in CamSur and Bicol who want coached training several times a week, and Manila and international travellers who want a training trip outside the city.
2. **THE PROBLEM**: They have to patch together training, recovery and a place to stay in separate places, and the 1 Dec 2026 benchmark found no coached HYROX-style venue outside Metro Manila online.
3. **HOW WE SOLVE IT**: We are building one site in the Capitol Complex, Pili, with coached HYROX-style and CrossFit-style classes, open gym, an outdoor running loop, a Foundations course for beginners, and sauna and ice bath recovery at launch, so they can train and recover in one place, with camps and stays planned for phase 2.
4. **WHY WE ARE DIFFERENT**: Unlike Manila studios, national gym chains and beach training camps abroad, BaseCamp plans coaching and recovery on the same site, set among freshwater lakes and mountains in Bicol, with published peso prices and a Filipino-language site.
5. **PROOF**: There are no members, coaches, reviews or real facility photos yet; what can be checked is the location in the Capitol Complex in Pili, the build underway ("Now being built"), a website in English and Filipino, published peso prices on that site (₱4,500 Athlete monthly; founding ₱3,150 for the first six paid months, cap 100), and renders or AI imagery labelled for what they are where the current label rule applies.
6. **ONE LINE**: BaseCamp CamSur, being built in Pili, Camarines Sur, will help athletes, beginners and travellers train and recover in one place.

### The sourced lines beside them (verbatim; status: followed, in the code)
| DNA line | Closest sourced line | File |
|---|---|---|
| Positioning (all six) | "BaseCamp CamSur is Southeast Asia's Performance Playground, where athletes, beginners, and travelers come to train, transform, and thrive: powered by nature, science, and community." | `basecamp_FE/src/data/brand.ts` POSITIONING_LINE |
| 1 Who | "Local athlete · CamSur & Bicol · 4–6 sessions a week" / "Manila & domestic traveler · Weekend escapes" / "International sports tourist · Southeast Asia & beyond" | `basecamp_FE/src/content/defaults.ts` home.rhythm.paths |
| 2 Problem | "Sports tourism is fragmented: Disconnected experiences requiring athletes to patch together training facilities, recovery options, and accommodation across multiple locations." | `basecamp_FE/src/data/about.ts` PROBLEM.gaps |
| 3 How | "A gym, coached classes and recovery (cold plunge, sauna, therapy) in one place, in Camarines Sur, Philippines." (say "ice bath and sauna" for launch; see conflicts) | `basecamp_FE/src/app/page.tsx` hero lede |
| 4 Different | "Not a gym. Not a spa. Not a camp. Not a resort." / "Lakes, forest, and mountains, not beaches." | `basecamp_FE/src/content/defaults.ts` story.positioning.notLine; `basecamp_FE/src/data/visit.ts` WHY_HERO |
| 6 One line | "Train. Transform. Thrive." (locked tagline, same in every language) | `basecamp_FE/src/data/brand.ts` TAGLINE |

Why the DNA lines differ from the sourced lines: "Performance Playground" and "Train. Transform. Thrive." are brand phrases, not descriptions; the DNA lines say plainly what exists and what is planned. Keep the brand phrases for public headlines; use the DNA lines to judge whether a draft is truthful.

## 1. Who we help: segments
Source: [CONTENT] home.rhythm.paths and home.personas; programme `whoFor` lists; pricing `audience` and `availability`.

| Segment | Situation | Problem | What they need to hear | Offer (published prices) and status |
|---|---|---|---|---|
| Local athlete, CamSur & Bicol | Trains 4–6 sessions a week | "Urban gyms fall short" [ABOUT]; no Bicol gym publishes prices, timetable or booking online [BENCH] | Coaching every week, recovery on site, a founding rate | Athlete ₱4,500/mo; founding ₱3,150 for the first six paid months (cap 100); Local Basic ₱2,500/mo; class packs. **At launch** |
| Beginner / new member | New to coached training | Intimidated by intense classes (implied by the Foundations on-ramp) | "Elite athletes train alongside fitness newcomers. Everyone is welcome." [CONTENT] story.positioning | Foundations on-ramp; 5-class intro pack ₱1,900. **At launch** |
| Manila & domestic traveller | "Weekend escapes"; "Weekends, 3D/2N camps or 1-week programs" | "Escape the city, train intensely, recover properly." | Day pass, how to get there (fly to Naga or Legazpi, drive to Pili) | Standard day pass ₱650; Weekend Premium ₱800; drop-in ₱450–600. **At launch**. Camps **phase 2, enquiry only** |
| International sports tourist | "Southeast Asia & beyond"; multi-day stays | Must combine training, recovery and accommodation themselves | "Story-worthy adventure combined with serious training." | Multi-day packages: **phase 2, enquiry only**; five-day immersive ₱60,000–120,000 |
| International camps (groups) | "Global fitness communities organizing training camps and group trips" | Needs a priced group package | Coached camp, recovery on site, stay together | **Phase 2**; no dates, no inclusions confirmed |
| Corporate wellness | Team off-sites, leadership development | "Wellness programming that actually engages participants" | Group training, recovery, custom programming | Corporate bookings: price on request. **At launch** per data |
| Digital nomads | "Staying for extended periods" | Needs fitness plus a long-stay base | Long-stay option | **[TO CONFIRM]**: persona links to /visit/camps#long-stays but no long-stay product or price exists |

Notes:
- The five personas and the three rhythm paths overlap; the three paths (local, domestic, international) are the primary model on the home page. PROPOSED: lead with the three paths; treat corporate and nomads as secondary until they have an offer.
- The local persona's body copy contains a banned superlative (see section 9, row 7); do not reuse it.

## 2. The problem we solve
Source: [ABOUT] PROBLEM; [BENCH] market.lists; [CONTENT] home.personas.

- Three gaps, verbatim titles from `basecamp_FE/src/data/about.ts`: "Urban gyms fall short" · "Wellness resorts miss the mark" · "Sports tourism is fragmented". Status: **followed** (on the About page).
- What the benchmark actually found in the Philippine market [BENCH] (findings about websites, not market claims to print as "first"):
  - No Philippine site combines coached HYROX-style training, sauna and cold plunge, and a stay package.
  - No site prices a multi-day training camp.
  - No Bicol gym publishes prices, a timetable or booking on its own website.
  - No local site has a Filipino version.
  - No HYROX simulation venue outside Metro Manila was found on the web.
- Do not reuse as fact: "no destination in Southeast Asia delivers all three elements" [ABOUT] PROBLEM.body. The benchmark's own reference set (Phuket and Bali venues) sells training, recovery and rooms together. Status: **owner call**; PROPOSED rewrite: limit the claim to the Philippines and to what the benchmark found.

## 3. How we solve it
Source: [ABOUT] PILLARS, IDENTITY, VISION; [CONTENT] home.completeSystem, story.brandPillars, story.positioning.breakdown.

| Idea | Sourced wording | Status |
|---|---|---|
| The promise | "Train. Transform. Thrive." Train = Effort, Transform = Adaptation, Thrive = Lifestyle | followed |
| One system | "This isn't three separate offerings: it's one integrated system where each element strengthens the others." | followed (but Thrive's café, events and yoga are planned/phase 2) |
| Who we are | "Sports first. Recovery as essential. A destination worth the trip." | followed |
| Training and recovery equal | "Training and recovery are equal priorities." | followed |
| Category | "Not a gym / Not a resort / A new category: Active Wellness + Sports Tourism" | followed; the "new category" claim is a stance, not a fact; never word it as "first" |
| Five brand pillars | Adventure · Recovery · Community · Nature · Performance ("Five pillars guide every decision.") | followed |
| Short line | "Train hard. Recover deeper. Live outdoors." | followed |

Delivery today versus later (detail in `soldoc/brand/brand-brain/04-the-basecamp-system.md` section 4):
- **At launch (per data):** coached CrossFit-style and HYROX-style classes, open gym, commercial gym, outdoor training and running loop, Foundations on-ramp, ice bath and sauna, stretch and mobility deck, corporate bookings.
- **Planned:** massage and physiotherapy subject to confirmed providers; advanced recovery (plunge circuits, hyperbaric, cryotherapy, NAD+ and others); café; events; outcome testing; lake and trail routes.
- **Phase 2:** yoga and breathwork, camps, skill clinics.

## 4. Products, services and surfaces (as they exist now; no invented specs)
Source: [CONTENT] pricingGroups and settings; owner corrections R1–R2 in `brain.json`; [GOV27] for the earlier approval request; [PROG]. All exact existing prices are **Published rates**; USD approximations use ₱58 = US$1.

| Offer | Published price | Availability |
|---|---|---|
| Local Basic (open gym, staffed hours, no classes) | ₱2,500/mo | at launch |
| Athlete (all coached classes, open gym) | ₱4,500/mo | at launch |
| Founding rate (Athlete at 30% off, cap 100) | ₱3,150 for each of the first six paid membership months | approved/published [R2] |
| Premium (all classes, 4 recovery credits, 2 guest passes) | ₱7,500/mo | at launch |
| 5-class intro / 10-class pack | ₱1,900 / ₱3,500 | at launch |
| Standard day pass / Weekend Premium day pass | ₱650 / ₱800 | at launch; owner-approved/published under R1 |
| Drop-in | ₱450–600 | at launch |
| Open gym day / week / month (all hours) | ₱300 / ₱1,200 / ₱3,500 | at launch |
| Sauna or ice bath / 5-session bundle | ₱450 / ₱2,000 | at launch |
| Sports massage or physio, 60 min | ₱1,200–2,500 | **planned**; provider to be confirmed |
| Camps: day workshop / weekend training-only / weekend all-inclusive / five-day | ₱3,500–6,000 / ₱7,500–12,000 / ₱18,000–35,000 / ₱60,000–120,000 | phase 2, enquiry only |
| Corporate bookings | price on request | at launch |

Surfaces:
- Website: public routes in English and Filipino (`/fil`), including first-visit help, policies and Manila/Singapore/Jakarta preparation guides; Filipino remains a draft for native-speaker review [GOV27]. The site is built but not confirmed live [PROG].
- Socials [CONTENT settings.socials]: Instagram @basecampcamsur, Facebook basecampcamsur, X @basecampcamsur, TikTok @basecampcamsurph (no URL yet).
- Email basecampcamsur@gmail.com. Phone 0918-905-1234 is **unconfirmed**: do not publish it.

## 5. Why we are different: competitor landscape (INTERNAL — never print any name below)
Source: [BENCH] market.table, competitors, reference; [COMB] top-10 list. Competitor prices are internal context only, quoted from [BENCH] as of 1 Dec 2026. BaseCamp figures are the published prices approved by R1–R2.

| Type | Names (never print) | What they are / their prices (source) | How BaseCamp differs | Proof status |
|---|---|---|---|---|
| Manila HYROX-style studio | OMMO Athletica (Greenhills) | Coached hybrid studio; drop-in ₱1,200; unlimited ₱1,747/week on a 4-month commitment (about ₱7,570/mo); open gym ₱750/week; free first class; does not claim HYROX status [BENCH] | Outside Metro Manila; sauna and ice bath on site; published Athlete ₱4,500 is about 41% lower | Plan only; no timetable, coaches or reviews yet |
| Manila boutiques (general) | (unnamed in source) | Coached classes plus recovery at ₱6,000–7,600/mo [BENCH] market intro | Published founding ₱3,150 sits at chain level | Price is approved; operating proof is absent |
| National gym chains | Fitness First PH; Anytime Fitness PH | Fitness First: "from ₱2,650" and "from ₱3,100" monthly, FitPass ₱483–646, 9 Metro Manila clubs, says it is an official HYROX training club (BaseCamp does not hold that status). Anytime: about ₱2,500/mo, joining fee ₱1,000 (search result) [BENCH] | Coaching included in the Athlete tier; recovery on site; a place people travel to | Plan only |
| Manila recovery studio | Cedo Wellness (Makati) | Contrast therapy, 45 min, ₱1,300 [BENCH] | Published sauna or ice bath price ₱450, on the same site as training | Plan only; ice bath and sauna are launch kit, not yet installed per any source |
| Bicol gyms | (recorded, not scored) | None publishes prices, a timetable or booking on its own website [BENCH] | Prices, booking flow and a Filipino site already built | Site built, not confirmed live |
| Neighbour venue, not a rival | CWC / VisitCamSur (Pili) | Pool day ₱150; 3-day 2-night stay from ₱1,999; seven languages, no Filipino [BENCH] | Coached performance training and recovery | Cross-linking is a PROPOSED idea, owner call; never attack it |
| SE Asia training destinations | Thanyapura Phuket (design reference), Tiger Muay Thai, Unit 27 (Phuket), Body Factory Bali, Wanderlust Fitness Village (Bali) | Priced camps with rooms and transfers, real timetables, named coaches, reviews. Example: Thanyapura fitness package 3 days ฿9,200 [BENCH] reference | Freshwater lakes, forest and mountains instead of beaches; peso prices; Filipino site | Location facts sourced; they have proof BaseCamp lacks (coaches, reviews, dated camps) |
| European sports resorts | Club La Santa (Lanzarote), Playitas (Fuerteventura) | Dated camps and races; Playitas says it is an official HYROX training club (not a model to copy in words) [BENCH] | Website benchmark only; not a market rival | n/a |
| Recovery / premium club benchmarks | Othership, Third Space | Recovery protocols with numbers; measured specs and written terms [BENCH] | Website benchmark only | n/a |
| Website design benchmarks [COMB] | Equinox, 1Rebel, Barry's, SoulCycle, Psycle, Bay Club, Life Time, F45, Solidcore, Orangetheory, David Lloyd, Remedy Place, SHA Wellness Clinic, Lanserhof | Scored for navigation, layout and proof | Not market rivals | n/a |

What local buyers expect to see [BENCH] (internal checklist, not claims): commitment and billing next to every price; joining fee or "no joining fee"; a free or cheap first try; pay-per-visit beside memberships; a bookable timetable with coach; cancellation and freeze rules in numbers; recovery explained with duration and safety screening; for visitors, stay and activity bundles with airport pickup.

Rules: never compare publicly ("better than X", "the Phuket of…"). The differences above are plans until built; describe them as what BaseCamp offers or plans, never as a ranking.

## 6. Origin / provenance story
Source: [CONTENT] story.founders, story.buildUpdates; [ABOUT] VISION_AHEAD; [GOV26]; [GOV27].

- Founders' vision, verbatim (`basecamp_FE/src/content/defaults.ts` story.founders): "Why here? While others do beaches, CamSur offers the freshwater and forest alternative. Cooler temperatures, calmer waters, mountain backdrops: a different kind of paradise." · "Why this approach? Training and recovery are equal priorities. Adaptation happens during recovery, not during training…"
- Signed "The BaseCamp CamSur founding team". **No founder is named** in any source: [TO CONFIRM].
- The project reports to the Governor of Camarines Sur for approval [GOV26], [GOV27]. How to describe the province's role in public (owner, operator, partner, host): **[TO CONFIRM]**. Operator legal name: "to be confirmed" on `/privacy`.
- Build: "The vision is clear and construction is underway." Design: "Raw concrete, natural timber and local stone. Shade-first, open-air, and never a mall gym." No dated construction photos exist yet.
- The vision ahead [ABOUT] VISION_AHEAD (training destination, wellness authority, sports tourism icon, flagship events, regional qualifying events) is **aspiration**. Never state it as achieved or underway.

## 7. Proof

### Proof we have (verifiable)
| Item | What can be checked | Source |
|---|---|---|
| Location | Capitol Complex, Pili, 4418, Camarines Sur; map pin 13.5961519,123.2456914 | [CONTENT] settings.contact |
| Build underway | "Now being built" hero status; "construction is underway" | [HOME], [CONTENT] story.buildUpdates |
| Published prices in pesos | Full approved price list with USD figures; the working tree labels them "Published rates" | [CONTENT] pricingGroups, `brain.json` R1–R2 |
| Bilingual site | English and Filipino routes, including first-visit, policies and three independent race-preparation guides (Filipino is a draft) | current working tree, [GOV27] |
| Honest image labels | "Concept render" / "AI-generated image" (Filipino: "Render ng disenyo" / "AI-generated na larawan") | [BENCH] summary.strengths, `basecamp_FE/src/i18n/fil/GLOSSARY.md` |
| Privacy notice | Form consent written for the Data Privacy Act; policy is a draft pending legal review | [BENCH] summary.strengths, [GOV27] |
| Founding counter | "X of 100 founding spots taken"; counter starts at 0 | [GOV27], [CONTENT] settings.founding |

Caveat: the website is built but not confirmed live [PROG]. Say "on the BaseCamp website" only once it is live.

### Proof we don't have yet: do not claim
- Coaches (names, credentials, photos): coaches array empty.
- Reviews, ratings or testimonials: none.
- Member counts: zero members; the founding counter starts at 0.
- Real facility photos: none yet. Current gallery, station/step, classes-hero and facility media are publicly labelled as generated, illustrative/unverified or concept renders; some other programme/editorial image provenance remains TBC.
- Opening date and opening hours: none confirmed; Proposed opening day 6 Mar 2027 and proposed hours (R3).
- Class times and capacity: the timetable is a sample week.
- Partners or sponsors: Villa Del Rey may be named as partner stay and shuttle (R4); no sponsors.
- HYROX or CrossFit affiliation: none. Say "HYROX-style" and "CrossFit-style" only.
- Awards and certifications: none in any source.
- Measured facility specs: only design figures (673 m², 3 zones, 2nd-floor wellness level); equipment list is a design list, not a purchase record.
- Outcome data from testing: testing is planned; no baseline or results exist.
- Camp dates and event dates: none.
- "First" claims ("The Philippines' first…", "Southeast Asia's first…"): unverified; do not claim.

### Current lines that claim proof we lack (retire or rewrite; status: wish = fix listed, not done)
| Line (verbatim) | File | Why | Action |
|---|---|---|---|
| "Prove results" / "Leave with data showing you're fitter, stronger, and healthier." | `basecamp_FE/src/data/about.ts` EDGE; `basecamp_FE/src/content/defaults.ts` differentiators | Testing is **planned** | Add "planned" or retire until testing exists |
| Brand proof row: "Purpose-built facilities", "Professional operations", "Authentic community", "Complete ecosystem" | `basecamp_FE/src/data/brand.ts` PROOF_ROW | None of these is built or operating yet | Not proof; use as aims only |
| "12 Recovery modalities · A complete recovery ecosystem, phased in" | `basecamp_FE/src/content/defaults.ts` home.stats | Most modalities are planned | Keep "phased in" visible or state the launch list |
| "people don't rush in for a workout and leave: they arrive early, stay late…" | `basecamp_FE/src/content/defaults.ts` home.dayFlow.quote | Describes members who do not exist yet | Rewrite as intent |
| "Core tier" badge wording "Most popular" | `basecamp_FE/src/content/defaults.ts` Athlete tier | No members yet [BENCH] fixes | Remove, do not reuse until members exist |

### What would become proof (plan, not done) [GOV26] p.3, [COMB] p.23
- Before opening: finish the website fixes, Google Business Profile, live founding-member count, monthly build updates, announce partners (once signed).
- At opening: launch race or fitness festival; HYROX partnership as an aim only, not held; collect reviews; local athlete ambassadors.
- After opening: camp packages for visitors; English and Filipino; publish results (visitors, jobs, tourism).
- Measures of success: founding members · Google rating and reviews · website sign-up rate · camp bookings · members still active after 3, 6 and 12 months.

## Gold-standard lines (verbatim, safe to reuse; status: followed)
- "Train & recover in Pili, CamSur" — `basecamp_FE/src/app/page.tsx` hero h1.
- "Now being built · Founding memberships open" — `basecamp_FE/src/app/page.tsx` heroStatus (built from settings).
- "Sports first. Recovery as essential. A destination worth the trip." — `basecamp_FE/src/data/about.ts` IDENTITY.
- "Fly into Naga or Legazpi. Drive to Pili. Train at BaseCamp." — `basecamp_FE/src/data/visit.ts` VISIT_GLANCE.
- "Lakes, forest, and mountains, not beaches." — `basecamp_FE/src/data/visit.ts` WHY_HERO.
- "Raw concrete, natural timber and local stone. Shade-first, open-air, and never a mall gym." — `basecamp_FE/src/content/defaults.ts` story.buildUpdates.
- "Elite athletes train alongside fitness newcomers. Everyone is welcome." — `basecamp_FE/src/content/defaults.ts` story.positioning.breakdown.

## Never print (public copy and image prompts)
- Every name in the section 5 table except BaseCamp itself, and any comparison with them. CWC / VisitCamSur: naming or cross-linking is an owner call (PROPOSED), never an attack.
- Status words BaseCamp does not hold: "official HYROX", "HYROX partner", "HYROX affiliate", "HYROX training club", "CrossFit affiliate", "CrossFit box", "official partner", "endorsed by".
- Avoid: "world-class", "Most popular" (until members exist), "now open" (until it is), "guaranteed results", and medical promises ("cures", "heals", "detox", "cellular regeneration").
- Do not use "all under one roof" until the indoor/outdoor conflict is settled (section 9, row 3).
- Internal vendor and tool names (hosting, storage, payment processors, AI tools) as marketing content.

## 8. Open decisions (owner; do not settle in drafts)
Source: brief conflicts list; [BENCH] decisions; [GOV27] "For your approval".

| # | Decision | Status |
|---|---|---|
| 1 | Approve the six DNA lines above (or replace with owner wording) | PROPOSED |
| 2 | Approve Step 2 prices: ₱800 weekend day pass, ₱3,150 founding, cap 100 | **resolved 2026-12-02:** exact existing price list approved; R1 |
| 3 | Founding offer: six months at 30% off only, or "or a lifetime alumni rate" | **resolved 2026-12-02:** first six paid months only, cap 100; no lifetime rate; R2 |
| 4 | Opening date, hours, class times, capacity | Proposed (R3), awaiting sign-off; coaches [TO CONFIRM] |
| 5 | Day-one recovery list (data: ice bath + sauna) | [TO CONFIRM] |
| 6 | Outdoor facility vs "under one roof" | owner call |
| 7 | Province's public role; operator legal name; founder names | [TO CONFIRM] |
| 8 | Phone number | [TO CONFIRM]; do not publish until confirmed |
| 9 | Villa Del Rey stay and shuttle: may it be named? | Settled 2 Dec: yes (R4) |
| 10 | Camps: enquiry only or online deposit | owner call |
| 11 | Open gym: Local Basic ₱2,500 (staffed hours) vs Monthly Pass ₱3,500 (all hours) | owner call |
| 12 | "First" claims: drop, soften, or back with evidence | owner call |
| 13 | Digital nomads and long stays: is there a product? | [TO CONFIRM] |
| 14 | Lead segments: three rhythm paths or five personas | PROPOSED: three paths first |
| 15 | Bali/Phuket place contrast in public copy | owner call (no venue names in any case) |
| 16 | Cancellation, freeze and refund terms | [TO CONFIRM] |
| 17 | Pursue a HYROX partnership (an aim in [GOV26]/[GOV27], not held); nothing may be claimed until signed | owner call |

## 9. Source conflicts
| # | Topic | Source A says | Source B says | Status / owner to confirm |
|---|---|---|---|---|
| 1 | Price approval | [GOV27]: prices "for your approval" | Owner correction R1 (2026-12-02) approves every exact price in the current list | **Resolved:** R1 supersedes the pending status; use "Published rates" |
| 2 | Founding offer | Older content offered "first six months, or a lifetime alumni rate" | Owner correction R2: Php 3,150 for each of the first six paid months, cap 100, no lifetime rate | **Resolved:** R2 wins |
| 3 | Indoor or outdoor | `basecamp_FE/src/content/defaults.ts` home.stats: "Dedicated outdoor training facility" (673 m²) | `basecamp_FE/src/app/facilities/training/page.tsx`: "All under one roof." | Owner call; not settled, do not print either as fact |
| 4 | "First" claim | [COMB] p.23 "Market: path to 10": use "The Philippines' first integrated sports destination", everywhere | [BENCH] fixes: "Back or soften" it (`basecamp_FE/src/app/page.tsx` h2) | Owner call; unverified, do not print as fact |
| 5 | Multi-sport village | `basecamp_FE/src/content/defaults.ts` differentiators: "Southeast Asia's first Multi-Sport Training Village" flagged **at-launch** | Same file: paddle, swimming, trail running, pilates, dance flagged **planned** | Flag is wrong or overclaims; owner call; not a fact |
| 6 | Problem statement | `basecamp_FE/src/data/about.ts` PROBLEM: "no destination in Southeast Asia delivers all three" | [BENCH] reference/competitors: SE Asian venues sell training, recovery and rooms together | Unverified; do not print; owner call |
| 7 | Local persona wording | `basecamp_FE/src/content/defaults.ts` personas: "world-class training facilities" | Banned-phrase list (brief) | Retire the phrase; not a claim BaseCamp can make |
| 8 | Infrared description | `basecamp_FE/src/content/defaults.ts` Infrared Zones (at-launch): "pain relief and detoxification" | Banned medical claims (brief); hyperbaric "for healing", red-light "cellular regeneration" (planned) | Retire; never print medical promises |
| 9 | Destination superlative | `basecamp_FE/src/content/defaults.ts` whyCamsur: "the Philippines' premier adventure tourism hub" | No source backs it | Unverified; owner call; do not print as fact |
| 10 | Prove results | `basecamp_FE/src/data/about.ts` EDGE "CamSur · Prove results" shown as a present promise | `basecamp_FE/src/content/defaults.ts` differentiators: prove-results **planned** | Flag wins: say "planned" or retire |
| 11 | Camp length | home.rhythm.paths: "3D/2N camps or 1-week programs" | pricing camps: weekend "2 days · 1 night"; "Five-Day Immersive" | Owner call (new) |
| 12 | Recovery at launch | Data: ice bath + sauna at launch | `basecamp_FE/src/app/page.tsx` lede "cold plunge"; `basecamp_FE/src/app/facilities/recovery/page.tsx` shows planned rooms as built [BENCH] | Data wins for claims; owner to confirm day-one list |
| 13 | Brand name spelling | `basecamp_FE/src/data/brand.ts`: "BaseCamp CamSur" | `basecamp_FE/src/app/page.tsx` destination summary and gallery copy: "Basecamp CamSur" / "Basecamp" | Use "BaseCamp CamSur" (SITE_NAME); fix copy |
| 14 | HYROX market step | [GOV26], [GOV27]: "HYROX partnership" | [COMB] p.23: "HYROX affiliate programme" | Both are aims, not held; never claim either |
| 15 | Phone | settings.contact 0918-905-1234 | [BENCH]: equals admin help-text example; neighbour club +63 918 905 2392 | Owner call; do not publish |
| 16 | Proof row | `basecamp_FE/src/data/brand.ts` PROOF_ROW presented as proof | Brief: no operations, members or community yet | Not proof until open; owner call |
