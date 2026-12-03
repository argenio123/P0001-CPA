# 05 — Thanyapura Phuket: BaseCamp CamSur's main design reference

Knowledge file for the **BaseCamp CamSur Brand Brain**. Written 2026-12-02. Read `04-the-basecamp-system.md` first: where this file disagrees with it on what the product is, 04 wins.

## How to use it

- **What it is:** an internal design benchmark. It says how the BaseCamp website compares with Thanyapura Phuket (the reference: a Southeast Asian training venue with recovery, camps and rooms) and 11 other sites, and which page patterns BaseCamp should copy, beat or avoid.
- **What it is not:** a partner, a supplier, a source of facts about BaseCamp, or public copy. Thanyapura's prices, distances, pool lengths, gym sizes and class counts are its own. Never reuse them as BaseCamp specs or prices.
- **Never-print rule:** no name below may appear in public copy, social posts, ads, alt text, file names or image prompts. Never compare publicly ("better than X", "the Phuket of…", "Bali-style"). Use the *pattern* (a package page, an hours table), never the name.
- **Status of everything in sections 5 and 6:** **PROPOSED** (from a research report; the owner approves). "(owner)" marks an idea that waits on a fact only the owner can give.
- Every exact BaseCamp price already in the current price list is an owner-approved **Published rate** under correction R1. Keep its amount, currency, unit, inclusion and availability together. Competitor prices are internal context only.

### Never print (benchmark and competitor sites)

| Set | Names |
|---|---|
| 1 Dec 2026 benchmark [BENCH] | Thanyapura (Thanyapura Phuket), Tiger Muay Thai, Unit 27, Body Factory Bali, Wanderlust Fitness Village (and CrossFit Wanderlust), Club La Santa, Playitas, Othership, Third Space, OMMO Athletica, Fitness First, Anytime Fitness, Cedo Wellness, Gold's Gym PH (in the SEO table) |
| 26 Nov 2026 benchmark [COMB] | Remedy Place, Equinox, 1Rebel, Barry's, SoulCycle, Psycle, Bay Club, Life Time, F45, Solidcore, Orangetheory, David Lloyd, SHA Wellness Clinic, Lanserhof, and HYROX's own website (hyrox.com) as a benchmarked site |
| Neighbour, not a competitor | CWC / VisitCamSur (CamSur Watersports Complex, Pili). Treat as neutral. Naming it, cross-linking or a VisitCamSur listing is a **PROPOSED** idea, owner call. Never attack or rank it publicly. |

"HYROX" itself may appear in public copy only as "HYROX-style" (see 04, section 3). The race series is not a partner.

Source keys: [BENCH2] `soldoc/benchmark/BaseCamp-Site-Benchmark-Remediation-2Dec-data.json` (2 Dec 2026; current BaseCamp remediation assessment) · [BENCH] `soldoc/brand/brand-brain/_sources/2026-12-01-site-benchmark-report.json` (1 Dec 2026; immutable historical baseline and frozen competitor evidence) · [COMB] `soldoc/BaseCamp-Combined-Reports.pdf` (26 Nov 2026; text extract `brain-src/BaseCamp-Combined-Reports.txt` (outside the repo)) · [PROG] `soldoc/BaseCamp-Progress-Report.pdf` (27 Nov 2026; extract `brain-src/BaseCamp-Progress-Report.txt` (outside the repo)) · [GOV27] `soldoc/BaseCamp-Governor-Briefing-27Nov-updated.pdf` · [CONTENT] `basecamp_FE/src/content/defaults.ts` (current working tree). [BENCH2] supersedes [BENCH] only for BaseCamp's current code state; competitor evidence and scores remain frozen in [BENCH].

## Current remediation result (2 December 2026)

BaseCamp's final pre-launch code score is **84/150**, with **5 of 15 requested dimension targets met** [BENCH2]. Mobile remains 6: 78 of 78 public EN/FIL routes passed the 390 × 844 audit; EN/FIL hamburger interactions passed open/visible/focusable/overflow/Escape/focus-restore checks; and the phone hero video is suppressed. Two of eight representative headless screenshots intermittently omitted fixed-header compositor layers. DOM/menu evidence and the same shared header on other captures suggest a capture artifact, but visual proof was not consistently clean enough to award the Mobile target of 7. This remains a code score, not proof of a live launch or real-world operations.

## 1. The 1 December verdict (frozen historical baseline)

This paragraph records the 1 December run and must not be read as the current working-tree result. Thanyapura was the closest match to BaseCamp in the set (training, recovery, camps and rooms in Southeast Asia) and the model for **how to package a training trip**. It was not the strongest site: it totalled 94 of 150 and ranked 8th of 13. BaseCamp, scored from its code because it was not live, totalled 73 of 150 and ranked **13th of 13**. BaseCamp was furthest behind on proof, schedule and events; it led Thanyapura on navigation, first screen and visual design, but those leads were 1–2 points, which the method calls noise. Source: frozen [BENCH] reference.intro, sites, method. Current remediation state is recorded in [BENCH2] and the status notes below.

## 2. The frozen range (scores from [BENCH], 1 Dec 2026)

Scores are 1–10 per dimension, same anchors for every site. Report.json gives raw scores only, with no total field. **I summed the 15 scores** (out of 150): Thanyapura sums to 94, matching "At 94" in reference.intro, so the report's totals are sums out of 150. The mean is a **simple unweighted average I computed** (sum ÷ 15). Method note: one point between two sites is noise; three points is a real difference.

| Rank | Site (internal only) | Total /150 | Mean /10 | How read |
|---|---|---|---|---|
| 1 | Tiger Muay Thai | 107 | 7.13 | raw HTML |
| 2 | Othership | 106 | 7.07 | text fetcher (design, mobile provisional) |
| 3 | Body Factory Bali | 103 | 6.87 | live |
| 4 | Third Space | 102 | 6.80 | text fetcher (provisional) |
| 5 | Unit 27 | 101 | 6.73 | live |
| 6 | Club La Santa | 98 | 6.53 | text fetcher (provisional) |
| 7 | Wanderlust Fitness Village | 97 | 6.47 | live |
| **8** | **Thanyapura Phuket (reference)** | **94** | **6.27** | live, thanyapura-phuket.com |
| 9 | Playitas | 92 | 6.13 | content server (provisional) |
| 10 | OMMO Athletica (Manila) | 90 | 6.00 | live |
| 11 | Fitness First PH | 81 | 5.40 | live |
| 12 | CWC / VisitCamSur (Pili) | 79 | 5.27 | live |
| **13** | **BaseCamp CamSur** | **73** | **4.87** | code build, not live |

### BaseCamp vs Thanyapura, per dimension

"Best" = top score in the set. "Rank" = BaseCamp's place of 13 (1 + sites scoring higher). "Target" = the improve card's target for BaseCamp, where one exists.

| Dimension | BaseCamp | Thanyapura | Gap | Best in set | BaseCamp rank | Target |
|---|---|---|---|---|---|---|
| First screen | 7 | 6 | **+1** | 9 | 2 | — |
| Programmes explained | 5 | 7 | −2 | 8 | 12 | 7 |
| Facilities presentation | 5 | 7 | −2 | 9 | 9 | 7 |
| Pricing | 6 | 7 | −1 | 9 | 10 | 8 |
| Lead paths and booking | 4 | 5 | −1 | 9 | 12 | 7 |
| Schedule and availability | 2 | 6 | **−4** | 9 | 13 | 7 |
| Travel and stay | 4 | 7 | −3 | 9 | 8 | 7 |
| Trust and proof | 2 | 7 | **−5** | 7 | 13 | 6 |
| Recovery and wellness | 5 | 6 | −1 | 9 | 7 | 8 |
| Community and events | 2 | 6 | **−4** | 9 | 13 | 6 |
| Content depth | 5 | 6 | −1 | 9 | 11 | 7 |
| Visual design | 7 | 6 | **+1** | 9 | 4 | — |
| Navigation | 7 | 5 | **+2** | 8 | 5 | 7 |
| Mobile | 6 | 6 | 0 | 8 | 4 | 7 |
| Brand story | 6 | 7 | −1 | 8 | 7 | 7 |

- **Furthest behind Thanyapura:** Trust and proof (−5), Schedule and availability (−4), Community and events (−4); next is Travel and stay (−3). All four wait mostly on owner facts.
- **Leads Thanyapura:** Navigation (+2), First screen (+1), Visual design (+1); Mobile ties. BaseCamp's visual design and mobile were judged from code, not phone screenshots.
- **Computed projection (mine, not in the report):** if every improve-card target were met, BaseCamp would total 105/150, between Body Factory (103) and Othership (106). An estimate, not a promise.

### Buyer facts ([BENCH] info: 26 facts, 0 = missing, 1 = partial, 2 = clear; my sums)

BaseCamp 25 of 52; Thanyapura 33 of 52 (Tiger highest, 40).
- BaseCamp ahead of Thanyapura: what each price includes, pay online, address and map, recovery menu with prices, FAQ, second language.
- Thanyapura ahead: camp/package price, accommodation, timetable with real times, opening hours, real photos, coach profiles, reviews, first-visit guide, events with dates, kids/teens policy, groups offer.
- Both missing: spots left, cancellation policy.

### The 26 Nov benchmark: context only ([COMB], superseded on scores and set by [BENCH])

18 sites, 25 criteria weighted navigation 45%, layout 35%, experience 20%. BaseCamp then scored 5.7 (14th of 15 scored); the jury score on Awwwards-style weights (looks 40%, ease 30%, originality 20%, content 10%) was 5.6. Thanyapura was not ranked then (thanyapura.com showed a splash page; [BENCH] read thanyapura-phuket.com). The methods differ, so do not compare 5.6 or 5.7 with 73/150.

| 26 Nov finding [COMB] | Status now ([PROG] 27 Nov, [BENCH] 1 Dec) |
|---|---|
| Full-screen offer pop-up on arrival | Fixed: "Offer pop-up no longer opens on arrival" |
| No join button in the header | Fixed: "Join button on every public page" |
| First screen showed only "TRAIN" | Fixed: "First screen says what BaseCamp is"; [BENCH] scores it 7 |
| Account needed to book or sign up | Fixed: booking requests and early-access forms need no log-in |
| Renders and AI images unlabelled | Fixed in the current tree: gallery, station/step sets and classes hero use automatic labels; facility walkthrough is labelled as a concept render; home footage says its source is unverified |
| ₱850 vs ₱800; "30%" vs 29% | Fixed and owner-approved: ₱800 weekend pass; ₱3,150 founding for each of the first six paid months (30% off ₱4,500), cap 100; no lifetime rate |
| No privacy policy or terms; copy-paste blocked; Next.js flaws | Fixed (policy and terms are drafts, legal review pending) |
| English only | Full Filipino route set and localized guides exist; native-speaker review remains pending |
| No reviews, coaches, real photos, event dates, opening hours | **Open, owner** |
| No "New here?" first-timer path | Fixed in `basecamp_FE/src/app/visit/first-visit/page.tsx`: five steps and what to bring; opening, parking, trial and participation-age facts remain TBC |
| Heavy hero video | Improved: desktop/tablet video remains deferred; phones at 600 px and below retain the poster and do not download the landscape video |

Still useful from 26 Nov: the recommended navbar (five plain items, one coloured main button kept outside the phone menu, a "New here?" link) and homepage order (hero with main + second button → proof strip → 3–6 offer cards → first visit → location → testimonials → offer with repeated button → newsletter → labelled footer). Status: **PROPOSED**; BaseCamp keeps six plain items (Classes, Facilities, Membership, Schedule, Visit, About).

## 3. What it does well (BaseCamp should match)

Thanyapura's numbers below are its own; internal context only. Source: [BENCH] reference.strengths, info.

| Pattern | Its evidence (its site, internal) | BaseCamp now | Match by |
|---|---|---|---|
| Package page with 3 priced tiers, comparison table, one shared "included in every package" list | Fitness: 3 days ฿9,200, 7 days ฿18,200, 14 days ฿34,300 (/package/fitness-package/) | Implemented in `basecamp_FE/src/app/visit/camps/page.tsx` with published package ranges and comparison; every package is Phase 2/inquiry-only; dates, spots, stay/provider and final inclusions remain TBC | Current; owner facts still needed |
| Short-stay ladder on one page with "no joining fees" and a one-day trial | day ฿900, week ฿2,500, month ฿4,500 | Day pass, open-gym day/week/month exist but sit apart | Idea 5 |
| Group and camp enquiry that asks headcount, rooms, meals, transfers, budget at once | /sports-camps/ | Implemented through `basecamp_FE/src/app/visit/groups/page.tsx` and the shared request form; the request is not a reservation; group-size, rooms, transfers, deposit and cancellation facts remain TBC | Current; owner facts still needed |
| Hard specs athletes plan around | 50 m pool, 25–28°C water, 500 m track, 900 sq m gym | Approved design targets and planned equipment counts are published with status labels; installed-equipment verification and operating measurements do not exist | Owner evidence still needed |
| Facility hours table with planned closures | /facilities-availability/ | "Opening hours to be announced" everywhere | Idea 4 (owner) |
| Real photos, coach profiles, reviews (info 2/1/1) | — | All 0 | Proof list below (owner) |

## 4. Where it falls short (BaseCamp must beat)

| Its weakness [BENCH] | BaseCamp's answer | Status |
|---|---|---|
| No online booking or payment for training; every "Book Now" opens an enquiry form | Instant booking and payment built, in test mode until live keys exist [PROG] | followed in code; live waits on owner accounts |
| No cancellation policy; package prices never say per person or whether a room is included | Publish cancellation, freeze and refund terms; every package says per person and room in/out | Partly followed: 12-hour class cancellation, refund handling and per-person camp prices are published; no-show, freeze, wider refunds and exact stay inclusion remain TBC |
| Its own numbers contradict each other (class counts; airport 15 vs 25 min) | One number per fact, set once in the content and reused | Followed for prices and founding offer; unresolved operating facts remain explicitly TBC |
| Key information in PDFs (spa prices, class fees, timetables); events listing shows only 2024 | Everything as web pages; events only with real dates | followed for prices; events wait on owner |
| Only partial second language | Full Filipino version | followed across the public route set (draft; native-speaker review pending) |
| Partial "what each price includes" | Every price with inclusions, in pesos and US$ at ₱58 | followed |

BaseCamp strengths named by [BENCH] and preserved or improved in the current tree: owner-approved prices in pesos with a US dollar figure; honest labels on AI images, unknown media and renders; a full Filipino version; a first screen that says what, where and "being built"; Data Privacy Act notice and form consent.

Gold-standard lines already in the code (quote, do not invent new claims):
- `basecamp_FE/src/app/page.tsx` hero h1: "Train & recover" / "in Pili, CamSur"; status line built as "Now being built" · "Founding memberships open".
- `basecamp_FE/src/content/defaults.ts`: "Published rates will be reviewed after the first 90 days."
- `basecamp_FE/src/content/defaults.ts`: "Opening day: date to be announced".
- `basecamp_FE/src/i18n/ui-sections/facilities.ts`: "Concept render" / "Render ng disenyo".

### Current remediation state (2 Dec working tree)

- **Implemented:** owner-approved published prices; the exact six-paid-month founding offer; bilingual first-visit and Manila/Singapore/Jakarta guides; a bilingual policies page with the enforced 14-day booking window, 15-minute checkout hold and 12-hour cancellation cutoff; the camps package/comparison page with every package marked Phase 2 and inquiry-only; and explicit Planned/Sample labels across schedule and events.
- **Implemented with status labels:** approved facility design targets and planned equipment fit-out; sauna and ice bath at launch; advanced recovery, massage and physiotherapy planned with providers TBC.
- **Media fixed for public labelling:** generated gallery images, station/step sets and the classes hero are labelled as AI-generated; the facility walkthrough is labelled as a concept render; the home hero says the illustrative footage source is unverified. Real dated site photos still do not exist.
- **Scoped claim cleanup implemented:** unsupported medical outcome and affiliation language, the classes result/coach promise and the camp "elite coaching" wording have been removed or rewritten around still-TBC formats, facilitators and providers. The permanent bans and evidence rules in 02/06 still apply to future edits.
- **Still owner/TBC:** opening date and hours; class times, capacities and coaches; coach profiles, reviews, partners and real photos; dated events; camp dates, spots, stay provider and transfers; remaining no-show, freeze, wider-refund and under-18 participation terms; public phone/legal operator; installed equipment; live production services.

## 5. The ideas BaseCamp takes (ranked; current status included)

Ranked by the report's page tiers and score gaps. Source: frozen [BENCH] reference.copy, pages, improve, reconciled against the current working tree. Build the pattern only; never print where it came from. An implemented pattern is not proof that its still-TBC facts exist.

| # | Idea | Where it applies | Waits on |
|---|---|---|---|
| 1 | Package page order: who it is for → priced tier cards → comparison table → shared inclusions → "perfect for you if" → photos → short form | `basecamp_FE/src/app/visit/camps/page.tsx`; implemented as a Phase 2 inquiry page | (owner) camp dates, spots, stay/provider and final inclusions |
| 2 | One shared "included in every package" block so tier cards show only what changes | `basecamp_FE/src/app/visit/camps/page.tsx`, `basecamp_FE/src/app/membership/price-guide/page.tsx`; comparison and package features implemented | Final common inclusions remain TBC |
| 3 | Group enquiry: group type (school team, gym, company, LGU), size, dates as yes / tentative / not decided, rooms, meals, transfers; says the request is not a reservation | `basecamp_FE/src/app/visit/groups/page.tsx`; implemented through the shared request flow | Group size, rooms, transfers, deposit and cancellation facts remain TBC |
| 4 | Facility hours table with a planned-closures column | /visit | (owner) hours per zone |
| 5 | Day, week and month cards in one row with "short passes count toward a membership"; mark one "Recommended", never "Most popular" before members exist | /membership/price-guide | (owner) whether passes count toward membership |
| 6 | Reply promise after every form ("we reply within 24 hours; if not, WhatsApp us"), plus Messenger and Viber | /contact, /schedule/book | — |
| 7 | Spec sheet with lengths, surfaces, temperatures (running-loop length, sauna capacity, plunge temperature, rig size) | /facilities/training, /facilities/recovery | (owner) measured numbers; brands only once bought |
| 8 | Level label and exact zone on every timetable cell (running loop, HYROX-style zone, recovery) | /schedule/timetable | (owner) real class times |
| 9 | Named-zone facilities map with a card per zone, labelled concept until built | /facilities | — |
| 10 | "Who are you?" menu by visitor type (first time, athletes, groups, families) | home page | — |
| 11 | Member vs non-member price per session, as a web table, not a PDF | price guide, /classes | (owner) member rate |
| 12 | 4-field free-trial form, "first-time guests only, one per person" | /membership or a founding "first class free" | (owner) whether to offer a trial |
| 13 | Day-by-day itinerary for a fixed-date camp plus the next 4 dates | /visit/camps, /schedule/events | (owner) camp dates |

From the rest of the set, for the gaps Thanyapura does not fill (patterns only; names stay internal):

| Gap | Pattern | Where |
|---|---|---|
| Schedule (2) | "Sample week: times confirmed before opening" title now; later time, class, coach, zone, level, spots left per cell; written booking rules | /schedule/timetable, /membership/policies |
| Trust (2) | Dated construction photos; coach profiles (owner); dated "what is open and what is not yet" log | /about/the-build, /about/coaches |
| Events (2) | Heading that matches status ("Events start when we open"); later date, time, inclusions, ticket price | /schedule/events |
| First visit (historical 0) | Five numbered steps and what to bring are implemented; health questions, participation age, parking, changing and trial facts remain TBC | `basecamp_FE/src/app/visit/first-visit/page.tsx` |
| Pricing (6) | "How long are you training with us?" picker with "₱X a day"; commitment and billing next to every price | /membership/price-guide |
| Recovery (historical 5) | Launch access/prices, a conservative safety box and starter contrast-use guidance are implemented; operating limits and participation age remain TBC | `basecamp_FE/src/app/facilities/recovery/page.tsx` |

## 6. The BaseCamp standard that follows

| # | Rule | Status | Source |
|---|---|---|---|
| 1 | Every published price shows PHP/₱ and a US$ approximation where supplied (Php 58 = US$1), plus unit, inclusion and availability | followed; owner-approved under R1 | [CONTENT], R1 |
| 2 | Every price also states commitment length, billing and joining fee (or "no joining fee") | PROPOSED (owner) | [BENCH] market |
| 3 | Every planned room or service carries "Planned" or "Phase 2" on its own card or row, on every page and the price guide | followed in the reconciled current tree; re-audit on content changes | [BENCH2] |
| 4 | Every render, unverified editorial image and non-real video is labelled; a picture without a label must be a real BaseCamp photo with provenance | followed in the current tree; actual provenance remains TBC for the home footage and editorial images | [BENCH2], [IMG] |
| 5 | Specs use measured numbers from the owner; never a benchmark's numbers; design figures labelled as design | owner call | 04 section 4 |
| 6 | Headings match status: retire "Compete every week" and "Every station has a weekly coached class" until they run | wish | [BENCH] fix 14 |
| 7 | No developer text reaches visitors: `/pay` shows "Online payment opens at launch" and a request link; key instructions are staff-only | followed | `basecamp_FE/src/app/pay/page.tsx` |
| 8 | Status honesty: "Now being built"; never "now open", an opening date or hours until the owner sets them | followed | `basecamp_FE/src/app/page.tsx` |
| 9 | One number per fact everywhere (one founding offer, one open-gym explanation, one phone) | followed for the founding and published price list; public phone remains TBC | [BENCH2], R1–R2 |
| 10 | Policies as web pages with numbers (booking window, checkout hold and class-cancellation cutoff); unresolved no-show, freeze, wider refunds and participation age stay TBC | partly followed | [BENCH2], `basecamp_FE/src/app/membership/policies/page.tsx` |
| 11 | Every new page ships in English and a Filipino draft at /fil | followed | [PROG] |
| 12 | Six plain menu items and a join button on every page; any new path ("New here?") fits inside them | followed / PROPOSED | [COMB], [PROG] |
| 13 | Never compare BaseCamp publicly with a benchmark or its location; the unused "Bali / Phuket / CamSur" contrast in `basecamp_FE/src/data/about.ts` (EDGE) stays off the site unless the owner approves | owner call | this file |
| 14 | Never claim official HYROX status. Playitas and Fitness First say they are official HYROX training clubs; BaseCamp does not hold that status and never claims it | followed | [BENCH] competitors, decisions |

## Proof we don't have yet (from the benchmark)

Do not claim, show or imply any of these until the owner supplies it. Source: [BENCH] summary.gaps, improve, fixes.
- **No coaches:** `coaches: []`; line-up "in preparation".
- **No reviews or testimonials:** `testimonials: []`; no rating, no member count (founding counter starts at 0).
- **No real photos:** renders and AI images only; no dated construction photos yet.
- **No hours and no opening date:** "Opening hours to be announced" everywhere.
- **Sample timetable, not live availability:** the schedule now labels itself Planned/Sample; exact time, coach, final length, capacity and spots remain TBC (`basecamp_FE/src/content/defaults.ts`).
- **No installed-equipment proof:** equipment figures are approved design targets and a planned fit-out, not an installation or operating record.
- **No live production service:** payment credentials, production storage, the public domain and deployment verification remain absent; `/pay` now gives visitors a launch-status/request message and hides key instructions behind the staff state.
- Also: no partners signed (`partners: []`), no dated events, no measured specs, no camp dates, no HYROX or CrossFit affiliation, no unverified "first" claims as fact.

### Owner decisions ([BENCH] decisions, topics verbatim)

| # | Status | Topic |
|---|---|---|
| 1 | Open | Opening date and hours |
| 2 | Open | Class times, coaches and capacity |
| 3 | Open | Coach line-up |
| 4 | **Settled 2026-12-02** | Founding offer: Php 3,150 for each of the first six paid months, 30% off Php 4,500, cap 100; no lifetime rate |
| 5 | **Settled 2026-12-02** | Existing Step 2 price list is owner-approved and published |
| 6 | Open | Open gym: Local Basic ₱2,500 vs Monthly Pass ₱3,500 |
| 7 | **Settled 2026-12-02** | Sauna and ice bath at launch; advanced modalities and provider services remain Planned |
| 8 | **Settled 2026-12-02** | Camps are Phase 2 and inquiry-only; dates, spots, stay/provider and final inclusions remain TBC |
| 9 | Open | Cancellation, freeze and refund terms |
| 10 | **Settled 2026-12-02** | Two indoor training rooms plus the 673 m² outdoor training zone; never claim all under one roof |
| 11 | Open | Phone number and operator's legal name |
| 12 | Open | Partner stay and transfers |
| 13 | Open | HYROX status |
| 14 | Settled | "Join early access" goes to the membership plans |

## 7. How to use this in work

### Prompts (copy, fill the brackets)

1. "Review `basecamp_FE/src/app/visit/camps/page.tsx` against 05 section 5, ideas 1–2: who it is for, published tier cards, a comparison table, shared inclusions and a short enquiry path. Use only camp prices from `basecamp_FE/src/content/defaults.ts`, with `Phase 2 · Inquiry only` on each package. Leave dates, spots, stay/provider and any unlisted inclusion as [TO CONFIRM]. Never name or describe the benchmark."
2. "Draft /visit/groups from 05 idea 3: group type, size, dates as yes / tentative / not decided, rooms, meals, transfers, and the line 'Submitting this form does not confirm a reservation'. English first, then a Filipino draft for /fil."
3. "Audit [page] against the 05 review checklist. List each failure with file and line, and say whether the fix waits on the owner."
4. "Write the /schedule/timetable intro and empty-state copy for the sample week: title it 'Sample week: times confirmed before opening', explain that times, coaches and spots are set before opening, and add a level and zone line per class type. No times, no coach names."
5. "Turn the 05 'proof we don't have yet' list and owner decisions into a one-page owner checklist, ordered by how many benchmark points each unblocks."
6. "Plan the public facilities-training spec line per zone from 05 idea 7. Use only figures in `basecamp_FE/src/data/facilities.ts` marked at launch; mark every other number [TO CONFIRM]. Never use benchmark figures."

### Review checklist for any new page

- [ ] No benchmark or competitor name (Never print list), no public comparison, no benchmark number reused as a BaseCamp spec.
- [ ] Status is honest: "being built"; no opening date, hours, class times, coach names, reviews or member numbers that do not exist.
- [ ] Every planned or phase-2 item says "Planned" / "Phase 2" on its own card or row.
- [ ] Every render or AI image carries its label (EN and /fil); no unlabelled photo of a finished gym.
- [ ] Every price: exact owner-approved published amount, currency, unit, inclusion and availability; commitment and billing once set (owner).
- [ ] No banned phrase: not "official HYROX", not "official partner", not "Most popular", not "all under one roof" while the indoor/outdoor question is open, no medical promises.
- [ ] One main action per section; every button goes to the right route (founding → /membership/founding, talk to us → /contact).
- [ ] Every form ends with a reply promise and a WhatsApp fallback; no developer text visible.
- [ ] Headings match what runs today; no "every week" for planned events or classes.
- [ ] English and Filipino draft both exist; the locked tagline "Train. Transform. Thrive." is unchanged in both.
- [ ] Phone-width check done (screenshots before launch).
- [ ] Every new fact cites its source file; anything unknown is [TO CONFIRM].

## Conflicts found (record; do not settle here)

| # | Topic | Source A | Source B | Status |
|---|---|---|---|---|
| 1 | Who outscores Thanyapura | [BENCH] reference.intro names five sites above its 94 | [BENCH] sites: seven score higher (Club La Santa 98 and Wanderlust 97 also) | Scores win; the intro lists the five to copy on pricing and booking |
| 2 | Which sites claim official HYROX club status | [BENCH] decisions: "as Playitas and Third Space do" | [BENCH] competitors: Playitas and Fitness First; Third Space card says not to claim it unless held | Report inconsistency; irrelevant to BaseCamp, which never claims it |
| 3 | Image labels | [BENCH] summary: "Every AI image and render is honestly labelled" | [BENCH] fix 6: social-gallery gym photos showed with no label | **Resolved 2026-12-02:** current gallery/media paths are labelled; real-photo provenance remains TBC |
| 4 | Recovery level | [COMB] p.3: "plunge pools, sauna, hyperbaric" | 04 / [CONTENT]: ice bath and sauna at launch, the rest planned | **Resolved 2026-12-02:** 04/current content wins; advanced modalities remain Planned |
| 5 | "The Philippines' first…" | [COMB] p.23 treats it as the target position | [BENCH] fix list: back or soften the unverified superlative | Not a fact; owner call |
| 6 | Founding cap | [COMB] p.28: "50–150" | [GOV27]: cap 100 | **Resolved 2026-12-02:** cap 100 under owner correction R2 |
| 7 | ₱4,500 vs Manila boutique | [BENCH] decisions: "26-41% below" | [BENCH] market table: "about 41% lower" | Internal context only; never printed |
| 8 | HYROX at opening | [COMB] p.23 lists a HYROX affiliate programme as a step | No agreement in any source | An aim only, not held; never claim |
