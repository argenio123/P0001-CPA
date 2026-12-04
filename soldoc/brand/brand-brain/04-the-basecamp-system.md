# 04 — The BaseCamp system: coached training + recovery + (later) camps and stays, branded BaseCamp CamSur

Knowledge file for the **BaseCamp CamSur Brand Brain**. **Read this first.** It defines what the product is. Every other file sits on top of it. Written 2026-12-02 from the Governor briefings (26 and 27 Nov 2026), the 27 Nov progress report, the 26 Nov combined website reports, the frozen 1 Dec site benchmark and the current `basecamp_FE` working tree. Where any other file disagrees on what the product is, this file wins. Owner corrections in `brain.json` → `corrections` win over this file; R1–R2 approve the existing price list and settle the founding offer.

BaseCamp is **pre-launch**. Nothing below is open to the public yet. Everything is a plan or a design until the owner confirms it is built.

Source keys:
[GOV27] `soldoc/BaseCamp-Governor-Briefing-27Nov-updated.pdf` (plan and calendar authority) ·
[GOV26] `soldoc/BaseCamp-Governor-Briefing.pdf` ·
[PROG] `soldoc/BaseCamp-Progress-Report.pdf` ·
[COMB] `soldoc/BaseCamp-Combined-Reports.pdf` (method and recommendations only; superseded on scores) ·
[BENCH] `soldoc/brand/brand-brain/_sources/2026-12-01-site-benchmark-report.json` (copy of the 1 Dec 2026 benchmark data) ·
[CONTENT] `basecamp_FE/src/content/defaults.ts` (claims authority, with each item's availability flag) ·
[DATA] `basecamp_FE/src/data/` (`facilities.ts`, `about.ts`, `visit.ts`, `workout-types.ts`) ·
[BRAND] `basecamp_FE/src/data/brand.ts` ·
[HOME] `basecamp_FE/src/app/page.tsx` ·
[GLOSS] `basecamp_FE/src/i18n/fil/GLOSSARY.md`.
Read current implementation status from the `basecamp_FE` working tree. Use the dev branch only as the historical 27 Nov baseline.

## 1. The idea in one line

**BaseCamp CamSur is a purpose-built training and recovery destination being built in the Capitol Complex, Pili, Camarines Sur: a coached gym (HYROX-style and CrossFit-style classes, open gym, strength floor, outdoor zone and running loop) with a recovery level (sauna and ice bath at launch, more planned), and training camps with partner stays planned for phase 2. It is sold under one name: BaseCamp CamSur.**

Short form for prompts: *a coached training gym + recovery, with camps and stays to follow, in Pili, Camarines Sur. Pre-launch.*

Source: [BRAND] `POSITIONING_LINE`; [HOME] hero lede; [CONTENT] programmes and availability flags; [GOV27].

## 2. Who does what

| Part / role | Who | In-house or partner | Status | Source |
|---|---|---|---|---|
| Brand, programming, coaching, memberships, day passes, booking | BaseCamp CamSur | In-house | Pre-launch. Operator's legal name **[TO CONFIRM]** ("to be confirmed" on /privacy) | [CONTENT], `basecamp_FE/src/app/privacy/page.tsx` |
| Approval of website launch and prices | The Governor (provincial government of Camarines Sur) | Approver | The exact existing price list was approved by the owner on 2026-12-02 (R1–R2). Website launch status and the public way to describe the province's role (owner, operator, partner, host) remain **[TO CONFIRM]** | [GOV26], [GOV27], `brain.json` corrections |
| Site | Capitol Complex, Pili, 4418, Camarines Sur | Location | Under construction ("Now being built") | [CONTENT] settings.contact, [HOME] |
| Coaches | None named | In-house (planned) | **[TO CONFIRM]**: coach line-up "in preparation"; coaches array empty | [CONTENT] people, [BENCH] decisions |
| Massage and physiotherapy | Planned providers | Partner / provider to be confirmed | **Planned**; no provider named or signed; requests are not open | [CONTENT] programmes `massage-physio` |
| Nutrition and mental-performance consults | Partner specialists | Partner | Planned; none named | [CONTENT] `wellness-consults` |
| Camp accommodation and shuttle | Villa Del Rey | Partner stay (named publicly, owner-approved 2026-12-02, correction R4) | May be named as "our partner stay" with its shuttle. Shuttle times are confirmed with each camp booking; never claim exclusivity or an official endorsement | [CONTENT] camps pricing, [DATA] `visit.ts` |
| Transport | Car rental and van transfer operators | Third parties | Generic; none named | [DATA] `visit.ts` |
| Race format | HYROX (the race series) | **No relationship** | BaseCamp trains "HYROX-style". No official status held. A HYROX partnership or affiliate programme is only a market idea | [GOV27] MARKET, [COMB] p.23, [BENCH] decisions |
| Training method | CrossFit | **No relationship** | "CrossFit-style" only. Terms page: affiliations "to be confirmed" | [CONTENT], `basecamp_FE/src/app/terms/page.tsx` |
| Website, booking, payments | BaseCamp team with an AI-assisted web build | In-house | Built and tested; live sign-ups and payments wait on accounts and approval | [PROG], [GOV27] |

BaseCamp is the designer, operator and seller of the whole experience. It does not resell another brand's programme.

## 3. How to say it: hierarchy

1. **Lead with what it is and where:** "Train & recover in Pili, CamSur." A gym, coached classes and recovery in one place, in Camarines Sur, Philippines. (Follow the hero model in [HOME], but say "ice bath and sauna" for launch, not "cold plunge"; see section 7, item 7.)
2. **Then the status:** pre-launch. "Now being built · Founding memberships open" (the hero status line). Never imply it is open.
3. **Then the offer:** founding membership, early access and published prices. Founding is Php 3,150 for each of the first six paid months, cap 100.
4. **Then the idea:** "Train. Transform. Thrive." Training and recovery as equal priorities; "Southeast Asia's Performance Playground" as the brand phrase.
5. **Partners:** "built with" / "with" a named partner only once the owner confirms the name may be used. Never "official partner".
6. **Formats:** "HYROX-style" and "CrossFit-style", always with "-style". Station names (SkiErg, Sled Push…) may be used as exercise names.

## 4. What it is made of (design intent; not built; not frozen)

| Layer | What | Availability (claims authority) | Source |
|---|---|---|---|
| Ground floor | Functional training area (rigs, turf), strength & cardio floor, lockers & showers, café bar, lounge & reception, yoga studio, stairs to recovery floor | Training areas at launch; café planned; yoga studio phase 2 | [DATA] `about.ts` FLOOR_PLAN, `facilities.ts` |
| Outdoor | 673 m² outdoor training zone and a running loop | At launch per data; current copy presents it with the two indoor rooms as one connected planned training floor | [CONTENT] home.stats, programmes; current `basecamp_FE/src/app/facilities/training/page.tsx` |
| Second floor | Wellness / recovery level | At launch as a floor; most modalities planned | [CONTENT] home.stats, [DATA] `facilities.ts` |
| Classes | Coached CrossFit-style group class; HYROX-style zone with 8 station classes (SkiErg, Sled Push, Sled Pull, Burpee Broad Jumps, Rowing, Farmer's Carry, Sandbag Lunges, Wall Balls); Foundations on-ramp; open gym; commercial gym; outdoor running | At launch (no times, coaches or capacity yet) | [CONTENT], [DATA] `workout-types.ts` |
| Recovery at launch | Ice bath (commercial, 4–6 people) and sauna (outdoor-rated infrared sauna, 6–8 people; data also names a Finnish-style dry sauna); stretch & mobility deck | At launch | [DATA] `facilities.ts` launchEquipment, [CONTENT] recovery.modalities |
| Recovery planned | Massage and physiotherapy subject to confirmed providers; cold plunge circuits and pools, hot plunge, contrast lanes, compression boots, red light, hyperbaric oxygen, cryotherapy, NAD+ music therapy, sleep lab, treatment rooms, gradual cooling rooms | **Planned**. Hyperbaric, cryotherapy and NAD+ need health screening | [CONTENT] recovery, advanced-recovery |
| Events | Night Games (HYROX-style), Friday Night Lights (CrossFit-style), night runs, leaderboards, time trials, obstacle races, festivals | **Planned**; no dates | [CONTENT] schedule |
| Testing | VO2 and lactate, body composition, mobility and strength baseline, sleep diagnostics, checkout reassessment | **Planned** | [CONTENT] programmes.assessment |
| Camps and stays | Day workshops, weekend camps (training-only or all-inclusive with Villa Del Rey stay and meals), five-day immersive | **Phase 2, enquiry only** | [CONTENT] camps pricing |
| Look of the building | Modern tropical; glass-forward; steel structure with warm wood accents; palms and native planting; "raw concrete, natural timber and local stone. Shade-first, open-air" | Design intent; renders only | [DATA] `facilities.ts` DESIGN, [CONTENT] story.buildUpdates |

The equipment list in `basecamp_FE/src/data/facilities.ts` is an **approved design target** and is now published by `basecamp_FE/src/app/facilities/training/page.tsx` as a **planned equipment fit-out**. Its quantities may be quoted only with that status and the statement that they will be verified before opening. It is not a purchase, delivery or installation record; never say the kit is on site until confirmed.

## 5. Why this combination beats what rivals offer

| Rival type | What they do | What only BaseCamp has (planned) | Proof status |
|---|---|---|---|
| Manila HYROX-style studios | Coached hybrid classes, live timetables, commitment-based prices | Coached HYROX-style training + sauna and ice bath + (later) stay packages in one place, outside Metro Manila | Plan only; [BENCH] market gaps |
| National gym chains | Many clubs, open gym, low monthly price | Coaching and recovery included in the offer; a destination people travel to | Plan only |
| Recovery studios | Sauna and cold plunge sessions | Recovery tied to training on the same site | Plan only |
| Southeast Asian training destinations (Phuket, Bali) | Priced camps with rooms and transfers, real coaches and reviews | Freshwater lakes, forest and mountains instead of beaches; a Filipino-language site; peso prices | Location facts sourced; everything else unproven |
| Neighbour venues in the Capitol Complex | Watersports, golf, pickleball, hotel stays | Coached performance training and recovery | Cross-linking is a PROPOSED idea [BENCH] |

The 1 Dec benchmark found that no Philippine site combines coached HYROX-style training, sauna and cold plunge, and a stay package, that no local site has a Filipino version, and that no HYROX simulation venue outside Metro Manila was found on the web [BENCH] market. That is the opening. It is a finding about websites, not a market claim BaseCamp can print as "the first".

## 6. What we may and may not say

### May say (sourced)
- "BaseCamp CamSur" is being built in the Capitol Complex, Pili, Camarines Sur. "Now being built." "Founding memberships open."
- "Train. Transform. Thrive." and "Southeast Asia's Performance Playground" (brand phrases, used as positioning, not as a ranking).
- A gym, coached classes and recovery in one place. HYROX-style and CrossFit-style training. A Foundations course for beginners.
- At launch: ice bath and sauna, mobility deck. Massage and physiotherapy are planned, subject to confirmed providers.
- Planned items, **with the word "planned"** (or "phase 2", or "coming later") in the same sentence or on the same card.
- Exact prices from the approved price list, described as **Published rates**, with the amount, currency, unit, inclusions and availability kept together; USD approximations use ₱58 = US$1.
- Fly into Naga or Legazpi, then drive to Pili. Drive times as the site gives them: Naga Airport (WNP), about 3 km, 10–15 minutes; Bicol International Airport (DRP), 70–77 km, 1.5–2 hours by car, 2–3 hours by van or bus (`basecamp_FE/src/data/visit.ts`).
- The cost of a week in Pili (room, meals, fares, training) as an **Estimate** with its listed sources, never as a quote. Camp day-by-day plans, race dates, prices, places and formats as **Proposed** (`basecamp_FE/src/data/visit.ts` CAMP_PLANS, `basecamp_FE/src/data/proposed.ts` PROPOSED_RACES).
- The site is in 10 languages; translations other than English are drafts (02 section 5.1).
- Renders and AI images, **labelled** "Concept render" / "AI-generated image" (Filipino: "Render ng disenyo" / "AI-generated na larawan").

### Never say
- "Official HYROX", "HYROX partner", "HYROX affiliate", "HYROX training club", "CrossFit affiliate", "CrossFit box", "official partner", "endorsed by".
- Never "Now open", coach names, member numbers, reviews or ratings: none exist. An opening date, hours, class times, event or camp dates may appear only as the **Proposed** values in correction R3, with the word "Proposed" in the same line.
- That planned rooms or services exist (cold plunge pools, hyperbaric, cryotherapy, NAD+, café, yoga studio, events, testing).
- Never "All under one roof": the approved design includes an outdoor zone. Any dimension or zone description is a design target until construction verification.
- Never "The Philippines' first…" or "Southeast Asia's first…" as a fact. These are unverified superlatives.
- "World-class", "most popular" (no members yet), "guaranteed results", and medical promises ("heals", "cures", "detox", "cellular regeneration").
- Any benchmark or competitor name in the README's never-print list, and any comparison with them.
- Internal vendor names (hosting, storage, payment processors, the AI tools used to build the site) as marketing content.

## 7. Conflicts to resolve (owner decisions)

| # | Topic | Source A | Source B | Status |
|---|---|---|---|---|
| 1 | Price approval | [GOV27]: Step 2 prices "for your approval" | Owner correction R1 (2026-12-02): every exact price in the current list is approved/published | **Resolved:** R1 wins |
| 2 | Founding offer | Older [CONTENT]/FAQ copy also offered a lifetime alumni rate | Owner correction R2: Php 3,150 for each of the first six paid months, cap 100; no lifetime rate | **Resolved:** R2 wins |
| 3 | Indoor or outdoor | [CONTENT] home.stats: "673 Square meters · Dedicated outdoor training facility" | Current `basecamp_FE/src/app/facilities/training/page.tsx`: "Two indoor rooms. A 673 m² outdoor zone. One connected training floor." | **Copy conflict resolved 2026-12-02:** it is a planned connected indoor/outdoor floor; never use "all under one roof" |
| 4 | Phone | [CONTENT] settings.contact 0918-905-1234 | [BENCH]: equals the admin help-text example; neighbour club lists +63 918 905 2392 | Owner call; do not publish the number until confirmed |
| 5 | Operator legal name | /privacy: "to be confirmed" | — | **[TO CONFIRM]** |
| 6 | HYROX status | [GOV27]/[GOV26]: "HYROX partnership" as a market step | No agreement in any source | Not held. Never claim |
| 7 | Recovery status | [CONTENT]/[DATA]: ice bath + sauna at launch; advanced modalities and provider services planned | Current home/facilities copy says ice bath and sauna at launch, marks advanced modalities Planned and places the disclaimer beside the showcase | **Claim-status mismatch resolved 2026-12-02.** The facility remains pre-launch; actual readiness is not claimed |
| 8 | Villa Del Rey | [CONTENT] camps: "Villa Del Rey accommodation"; [DATA] visit: shuttle | Owner approval 2026-12-02 | **Settled:** may be named (R4) |
| 9 | Camps payment | [CONTENT]: "Inquiry only" | Checkout accepts phase-2 items as a deposit [BENCH] fixes | Owner call |
| 10 | Open gym prices | Local Basic ₱2,500 (staffed hours) | Open-gym Monthly Pass ₱3,500 (all hours) | Owner call: explain or align |
| 11 | Province's role | Briefings go to the Governor | No public wording in any source | **[TO CONFIRM]** |

The full numbered list is in `00-README.md` → Open items.

## 8. The plan, in short

- **Now (27 Nov 2026):** website Steps 1 and 2 built, tested and awaiting the Governor's approval; 49 of 61 tasks done; live sign-ups and payments wait on accounts [GOV27], [PROG].
- **Approved/published 2 Dec 2026:** the exact existing price list, including the ₱800 weekend day pass and founding at ₱3,150 for each of the first six paid months (30% off the ₱4,500 Athlete rate), cap 100. Filipino copy remains a draft pending native-speaker review.
- **Step 2, content:** real build, team and coach photos; opening date and class times; first reviews and partner logos [GOV27].
- **Step 3, budget:** professional photo and film shoot (including vertical phone video); 3D walk-through [GOV27].
- **Market:** Google Business Profile; launch race or festival; HYROX partnership (an aim, not held); camp packages for visitors [GOV27]. Before/at/after opening sequence and measures of success (founding members, Google rating, sign-up rate, camp bookings, members active at 3, 6 and 12 months) are in [GOV26] p.3.
- **Opening date: none confirmed.** Proposed: Saturday 6 March 2027 (R3), awaiting sign-off.
- Proposed values (2 Dec 2026, awaiting owner sign-off; single source `basecamp_FE/src/data/proposed.ts`, timetable and events in `basecamp_FE/src/content/defaults.ts`): opening day Sat 6 Mar 2027; hours Mon-Fri 5:00 AM-10:00 PM, Sat-Sun 6:00 AM-8:00 PM (recovery Mon-Fri 7:00 AM-9:00 PM, Sat-Sun 8:00 AM-7:00 PM; outdoor daily 5:00 AM-6:30 PM; coach on the floor Mon-Fri 6-10 AM and 4-9 PM, Sat-Sun 7 AM-12 PM); closures Good Friday, Christmas Day, New Year's Day; a 23-session week with class sizes (stations 12, group 16, Foundations 8, simulation 20); dated events (Founders Workout 6 Mar, Friday Night Lights weekly from 12 Mar, Opening Race 27 Mar, monthly time trial from 4 Apr, Night Games from 24 Apr; members free, non-members the day-pass price); camps 15-16 May and 7-11 Jun 2027 with 16 places; membership terms pending legal review; ages 16+ (13-15 in Foundations with a guardian), 18+ for sauna and ice bath; recovery settings; first-aid and CPR certified staff.
- Retail prices in the current price list are approved/published. Revenue, budget, cost, forecast and other plan figures remain **Estimates** unless a later authority says otherwise; never invent any.
- No business plan, roadmap or financial model is in either folder. If one is written, it becomes the plan authority and this section is updated (Update mode).
