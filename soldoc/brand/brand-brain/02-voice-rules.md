# BaseCamp CamSur Brand Brain — 02 Voice rules

Knowledge file for the **BaseCamp CamSur Brand Brain**. Read `soldoc/brand/brand-brain/04-the-basecamp-system.md` first: where this file and the system file disagree on what the product is, the system file wins. Owner corrections in brain.json → `corrections` win over both; R1–R2 approve the existing price list and settle the founding offer. Written 2026-12-02 and reconciled against the current `basecamp_FE` working tree, the Governor briefings, the progress report, the combined reports and the frozen 1 Dec benchmark.

BaseCamp is **pre-launch**. Published prices exist, but nothing is open, staffed or scheduled yet; each offer still follows its at-launch, planned or phase-2 availability.

Source keys (paths relative to `C:/code/project_september_2026_to_present/P0001-CPA`; implementation status read from the current `basecamp_FE` working tree):
[CONTENT] `basecamp_FE/src/content/defaults.ts` · [BRAND] `basecamp_FE/src/data/brand.ts` · [HOME] `basecamp_FE/src/app/page.tsx` · [ABOUT] `basecamp_FE/src/data/about.ts` · [VISIT] `basecamp_FE/src/data/visit.ts` · [FAC] `basecamp_FE/src/data/facilities.ts` · [WT] `basecamp_FE/src/data/workout-types.ts` · [WD] `basecamp_FE/src/data/workout-details.ts` · [LP] `basecamp_FE/src/components/membership/LaunchPromos.tsx` · [UI] `basecamp_FE/src/i18n/ui.ts` · [GLOSS] `basecamp_FE/src/i18n/fil/GLOSSARY.md` · [FIL] `basecamp_FE/src/i18n/fil/phrases.ts`, `basecamp_FE/src/i18n/fil/content.ts`, `basecamp_FE/src/i18n/fil/data/brand.ts` · [GOV27] `soldoc/BaseCamp-Governor-Briefing-27Nov-updated.pdf` (plan authority) · [GOV26] `soldoc/BaseCamp-Governor-Briefing.pdf` · [PROG] `soldoc/BaseCamp-Progress-Report.pdf` · [COMB] `soldoc/BaseCamp-Combined-Reports.pdf` · [BENCH] `soldoc/brand/brand-brain/_sources/2026-12-01-site-benchmark-report.json`.

Status words used in this file: **followed** (existing copy does it) · **followed (draft)** (Filipino copy does it; native-speaker review pending [GOV27]) · **wish** (stated, not followed) · **owner call** (undecided) · **PROPOSED** (drafted by Claude, owner to approve).

## 1. How we sound

| Trait | Meaning | Sounds like (verbatim) | Not like (verbatim, from the site) | Status |
|---|---|---|---|---|
| Plain and specific | Say what it is, where, and what you can do now. Short words, concrete nouns. | "Fly into Naga or Legazpi. Drive to Pili. Train at BaseCamp." [VISIT] | "Basecamp CamSur represents a bold new category in sports tourism: an integrated destination where elite performance training, evidence-based recovery, and authentic lifestyle converge to create transformative experiences." [HOME] | followed in newer copy; deck-era copy still breaks it |
| Honest about status | Pre-launch facts stated openly; unknowns called unknown. | "Freeze policies will be published before opening." [CONTENT] | "Race the floor. Compete every week." (`basecamp_FE/src/app/schedule/events/page.tsx`; retire: all events are planned, not weekly) | followed in labels; wish in some headings |
| Coach's voice | Short imperative cues, the way a coach talks on the floor. | "Drop low. Drive hard. / Own every step. / Move the immovable." [WD] | "a biohacking playground for athletes" [CONTENT] recoveryTeaser | followed on class pages |
| Serious about results, joyful about the work | Effort and recovery both matter; no hype. | "Results-driven, but joyful." [CONTENT]; "Hard training only pays off when you recover properly." [CONTENT] brandPillars | "Leave with data showing you're fitter, stronger, and healthier." [ABOUT] EDGE (testing is planned, not running) | followed |
| CamSur as a feature | The place is a reason to come, stated without borrowing other places' fame. | "CamSur is a feature, not a compromise: natural beauty, accessibility, and local culture." [CONTENT] whyCamsur; "Lakes, forest, and mountains, not beaches." [VISIT] | Any "the Bali/Phuket of the Philippines" line (pattern to avoid; not found in copy) | followed |
| Filipino: everyday Taglish | Short, confident, energetic; English where Filipinos say the English word at the gym [GLOSS]. | "Mag-train nang todo." [GLOSS]; "Itinatayo na ngayon · Bukas na ang founding memberships" [FIL] | "magpagaling" for recover (reads as healing from sickness) [GLOSS] | followed (draft) |

**We are not** (sourced): "Not a gym. Not a spa. Not a camp. Not a resort." [CONTENT] story.positioning.notLine; "No “mall gym” feel" [FAC] DESIGN; "This isn't a hotel spa" [FAC] RECOVERY.quote. We are also not loud about things that do not exist yet.

## 2. Words & phrases we use

### 2.1 Locked lines (verbatim; never paraphrase, never shorten, keep the full stops)

| Line (EN) | Filipino | Where it is used | Status |
|---|---|---|---|
| "Train. Transform. Thrive." | Same in every language: stays English [GLOSS] | [BRAND] `TAGLINE`; home title tag [HOME]; [CONTENT] home.completeSystem.title and home.earlyAccess.title; story pillars; in the logo per the shared brief | locked, followed |
| "Southeast Asia's Performance Playground." | "Ang Performance Playground ng Timog-Silangang Asya." ([FIL] `basecamp_FE/src/i18n/fil/data/brand.ts` `PLAYGROUND`) | [BRAND] `PLAYGROUND`; footer (`basecamp_FE/src/components/layout/Footer.tsx`); [CONTENT] differentiators.intro; story headline | locked, followed; Filipino followed (draft) |
| "BaseCamp CamSur is Southeast Asia's Performance Playground, where athletes, beginners, and travelers come to train, transform, and thrive: powered by nature, science, and community." | "Ang BaseCamp CamSur ang Performance Playground ng Timog-Silangang Asya, kung saan pumupunta ang mga atleta, baguhan, at biyahero para mag-train, mag-transform, at umunlad: pinapagana ng kalikasan, agham, at komunidad." | [BRAND] `POSITIONING_LINE`; home meta description [HOME] | locked, followed; Filipino followed (draft) |
| "Train hard. Recover deeper. Live outdoors." | "Mag-train nang todo. Mag-recover nang mas malalim. Mamuhay sa labas." | [BRAND] `SHORT_LINE` only; not rendered on any page on dev | locked as a constant; where to use it is an **owner call** |
| TRAIN / TRANSFORM / THRIVE (pillar names, capitals) | Same in every language [GLOSS] | [HOME] hero index and pillars; [CONTENT] completeSystem | locked, followed |

Rules for locked lines: "Performance Playground" is a brand phrase, not a ranking; never turn it into "the best" or "the only" anything. Never translate the tagline or the pillar names.

### 2.2 Signature lines (sourced and recurring; keep verbatim when used; not locked)

| Line | Filipino | Where | Status |
|---|---|---|---|
| "Train & recover / in Pili, CamSur" (hero headline) | "Mag-train at mag-recover / sa Pili, CamSur" | [HOME], [FIL] | followed |
| "Now being built · Founding memberships open" (hero status) | "Itinatayo na ngayon · Bukas na ang founding memberships" | [HOME] `heroStatus`, [FIL] | followed |
| "Recovery is infrastructure." | "Ang recovery ay imprastraktura" (fixed in [GLOSS]) | [CONTENT] home.recoveryTeaser.title; related "Every promise is infrastructure." [FAC] | signature line; locking it is an **owner call** |
| "Not a gym. Not a resort. A new category." | "Hindi gym. Hindi resort. Bagong kategorya." | [CONTENT] differentiators.title; [ABOUT] VISION columns | signature line; a second form exists (C15); do not add new variants |
| "Own the night." | "Angkinin ang gabi." ([GLOSS] item 7: may read better in English) | [CONTENT] home.afterDark | campaign line for **planned** night events only |
| "Recovery-forward, not workout-forward." | [FIL] draft | [FAC] RECOVERY.title | vocabulary |
| "Train. Explore. Recover." | [FIL] draft | [VISIT] camp flow | vocabulary; camps are phase 2 |

### 2.3 Calls to action by surface

| Surface | Label now (EN / FIL) | Goes to | Status / note |
|---|---|---|---|
| Header, every public page | "Join" | membership plans | followed [GOV27] "Join button on every page" |
| Home hero, primary | "Join early access" / "Sumali sa early access" | /membership#tiers (`basecamp_FE/src/components/members/EarlyAccessLink.tsx`) | followed; deliberate, settled in [PROG] and [BENCH] decisions. The label says "early access" but opens paid plans (C5) |
| Home hero, secondary | "See the facilities" / "Tingnan ang mga pasilidad" | /facilities | followed |
| Founding offer (home, founding page, founding pass) | "Become an early member" / "Maging early member" ([CONTENT] settings.founding.ctaLabel) | /membership/founding or the founding pay link | followed |
| About: design and the-build pages | "Become an early member" | /contact | wish: [BENCH] says point it to /membership/founding (C11) |
| Contact page | Title "Become an early member."; "Join now"; "Send email"; "Call now"; "Open chat" (WhatsApp) | early-access list; mail; phone; WhatsApp | phone and WhatsApp use an unconfirmed number (C18) |
| Launch promotions cards [LP] | "Purchase" / "Bumili"; "Book a camp" / "Mag-book ng camp" | /pay; booking request | "Purchase" ends at a developer message until payments are live; "Book a camp" while camps are "Inquiry only" (C12) |
| Price guide (`basecamp_FE/src/components/membership/FromPrices.tsx`) | "Get a Book" ×8 / "Mag-book" | booking chooser | retire; replacement is an owner call (C6) |
| Facilities closing band [FAC] | "Register for previews" (body: "Join early access to receive preview and tour announcements when they become available.") | early-access sign-up | followed |
| Class pages | "Join the class waitlist", "Join waitlist", "Request this session" | contact / booking request | followed |
| Visit pages | "Plan your visit", "Get directions" | /visit, map | followed |

PROPOSED: one label per action, one action per label. "Join early access" = see plans and get updates; "Become an early member" = the founding offer at /membership/founding; "Purchase" only once online payment is live; camps say "Send a camp inquiry" while camps are inquiry only. Owner to approve.

### 2.4 Vocabulary we reach for

| Use | Rule | Source / status |
|---|---|---|
| "HYROX-style", "CrossFit-style" | Always with "-style". Station names (SkiErg, Sled Push, Sled Pull, Burpee Broad Jumps, Rowing, Farmer's Carry, Sandbag Lunges, Wall Balls) may be used as exercise names. "HYROX-inspired endurance" ([CONTENT] disciplines) is a stray form: PROPOSED change to "HYROX-style" | [CONTENT], [WT]; followed |
| "BaseCamp CamSur" first, "BaseCamp" after, "CamSur" for the place, "Pili, Camarines Sur" in addresses | Never "Basecamp", "Base Camp" or "Basecamp CamSur" (5 strays, see section 7). All-caps "BASECAMP" only as the faded ghost word in `basecamp_FE/src/data/features.ts` | [BRAND] `SITE_NAME`; followed with strays |
| "coached", "scaled", "Foundations on-ramp", "open gym", "athlete hours", "staffed hours", "day pass", "drop-in", "class pack", "founding member", "early member" | Plain gym words; these stay English on Filipino pages [GLOSS] | followed |
| "ice bath", "sauna", "mobility deck" | At-launch recovery design. Massage and physiotherapy are planned provider services. "cold plunge" is for planned circuits and pools | [CONTENT] recovery, [FAC] launchEquipment; current working tree |
| "Planned" / "Nakaplano"; "Phase 2" / "Phase 2"; "At launch"; "Published rate"; "to be announced" / "iaanunsyo pa"; "to be confirmed"; "In preparation"; "Coming soon" | Status word in the same sentence or on the same card as the item. [GLOSS] lists "nakaplano / planado": PROPOSED use "Nakaplano" only, as [FIL] does | [CONTENT], [FIL], `basecamp_FE/src/app/terms/page.tsx`; followed |
| "Proposed hours: Mon–Fri 5:00 AM–10:00 PM · Sat–Sun 6:00 AM–8:00 PM", "Proposed week: from Saturday 6 March 2027" | The accepted way to talk about hours and class times until the owner confirms them (R3); Filipino "Panukala" | [CONTENT] settings.contact.hours, timetable; followed |
| "built with", "with", "uses" for partners | "Built with partners." is the section title in [ABOUT]; partners list is empty, so the section stays hidden until a signed partner exists | [ABOUT] PARTNERS; followed |
| lakes, forest, mountains, freshwater, "Shade-first", "open-air", "raw concrete, natural timber and local stone" | Place and design words | [VISIT], [FAC], [CONTENT] buildUpdates; followed |

## 3. Words we never say

| Word / phrase | Why | Sourced or inferred |
|---|---|---|
| "official HYROX" | Never: BaseCamp holds no HYROX status of any kind | Sourced [BENCH] decisions, [GOV27] |
| "HYROX partner" (and "HYROX partnership" as a fact) | Not held: a partnership is only a market aim in [GOV26]/[GOV27]; never state it | Sourced |
| "HYROX affiliate" | Never: no affiliation exists | Sourced [COMB] p.23, [BENCH] |
| "HYROX training club" | Not held: only claimable if BaseCamp holds that status | Sourced [BENCH] decisions |
| "CrossFit affiliate" | Never: "CrossFit-style" only; terms page says affiliations "to be confirmed" | Sourced `basecamp_FE/src/app/terms/page.tsx` |
| "CrossFit box" | Never: implies an affiliate gym; no affiliation exists | Sourced (brief banned list) |
| "official partner" | Never: no signed partner in any source; use "built with" / "uses" | Sourced (system file, skill rule) |
| "endorsed by" (added) | Never: no endorsement exists | Sourced (system file section 6) |
| "world-class" | Never: unprovable superlative; on the site twice, both to retire | Sourced (brief); inferred reason |
| "Most popular" | Not true before any member joins; use "Recommended" | Sourced [BENCH] fixes |
| "now open" | Never before the owner sets the launch phase to live; the code shows it only then | Sourced [HOME] `heroStatus` |
| "cures" | Never: medical claim; "Nothing on this site is medical advice." | Sourced [CONTENT] recovery.disclaimer |
| "heals" | Never: medical claim | Sourced (system file section 6) |
| "detox" (incl. "detoxification") | Never: medical claim; the site itself says "not detox food culture" | Sourced [FAC] FUEL.title |
| "cellular regeneration" (added) | Never: medical claim; removed from current public content on 2026-12-02 | Sourced (system file section 6) |
| "pain relief" (added) | Never: medical claim; removed from current public content on 2026-12-02 | Inferred from the disclaimer |
| "guaranteed results" | Never: outcome promise; testing is planned, not running | Sourced (brief) |
| "all under one roof" | Not settled: conflicts with the 673 m² outdoor training space (C3); avoid until the owner decides | Sourced [BENCH] fixes |
| "Philippines' first" / "Southeast Asia's first" (added) | Never as fact: unverified superlatives; [BENCH] says back or soften | Sourced [BENCH] improve |
| "Get a Book" (added) | Never: wrong wording on the price guide | Sourced [COMB] p.27, [BENCH] |
| "Compete every week" (added) | Not true: every event format is planned | Sourced [BENCH] fixes |
| "magpagaling" for recover (Filipino) | Avoid: reads as healing from sickness; use "mag-recover" | Sourced [GLOSS] |

## 4. Sentence & formatting rules

| Rule | Example (verbatim) | Status |
|---|---|---|
| Headlines: sentence case, short, end with a full stop | "Launch rates." [LP]; "Come train with us." [VISIT]; "Choose your tier." | followed |
| "At a glance": three short lines, each a full sentence | "Weekend camps. / Week-long trips. / CamSur field trips." [VISIT] | followed |
| Class statements: three lines, ≤27 characters each | "Squat deep. / Throw high. / Finish strong." [WD] | followed |
| Intros ≤2 sentences; glance summaries ≤25 words | Rule stated in comments in [ABOUT] | followed |
| Join clauses with a colon, not an em dash | "Published rates in Philippine pesos: inclusions and access windows are listed on each plan." (preferred pattern) | followed; strays with "—" in older content details |
| Serial (Oxford) comma | "athletes, beginners, and travelers" [BRAND] | followed (mostly) |
| American spelling: inquiry, traveler, program, organization, optimized | Strays: "socialise" [FAC], "stabilising" [WD], "enquiry" on privacy/terms pages | followed (mostly); PROPOSED fix strays |
| Numbers as digits; thousands comma; metric with a space; en dash for ranges | "673 m²", "1,000 m", "4–6 people", "Php 1,200–2,500" | followed |
| Product and tier names in Title Case, English in both languages | Local Basic, Athlete, Premium, Standard Day Pass, Weekend Premium Pass, 10-Class Pack [GLOSS] | followed |
| Percent savings must be true arithmetic | ₱3,150 vs ₱4,500 = 30% [GOV27]; "about 11%" for the recovery bundle [CONTENT] | followed |
| Emoji and hashtags | No rule and no examples in any source. PROPOSED: no emoji in site copy; hashtags only on social, list to be set by the owner | owner call |

### 4.1 Prices

| Surface | Format now | Source |
|---|---|---|
| Website text and cards | "Php 3,150", "Php 1,200–2,500"; null price shows "On request" | `basecamp_FE/src/content/format.ts` `formatPhp` |
| Website display-size price | "3,150 Php" (currency moved after the figure) | `basecamp_FE/src/components/membership/Money.tsx` |
| USD figure | "≈ US$78", at "Php 58 = US$1" | [CONTENT] pricing.notes |
| Structured data, booking labels, admin inputs | "₱450", "From (₱)" | `basecamp_FE/src/components/seo/JsonLd.tsx` |
| Governor briefings | "₱800", "₱3,150" | [GOV27] |
| Filipino pages | Same figures; "/buwan", "bawat session" | [GLOSS]; followed (draft) |

- **PROPOSED:** one format for all new copy (social, replies, briefings, documents): peso sign, no space, comma thousands, en-dash ranges: "₱3,150", "₱1,200–2,500". Changing the site formatter from "Php" is a code change and an **owner call**.
- Every current price is an owner-approved **Published rate** under correction R1. Use the exact price-list amount, currency, unit, inclusion and availability; never infer a new price or imply that a planned service is available merely because its price is published.
- Money from plans and models is an **Estimate**. No revenue, budget or cost figure exists in the sources; never invent one.
- Superseded figures, never printed: ₱850 weekend pass, ₱3,200 founding, "29%", founding cap "50–150" [GOV27].

## 5. Channel notes

| Channel | How to write | Status |
|---|---|---|
| Website, English | Order: what + where → status → one action (hero model in [HOME]). Status word on every planned or phase-2 card. Label on every render or AI image. Short headlines with full stops. | followed; fixes in section 7 |
| Website, Filipino (/fil) | Everyday Taglish [GLOSS]. Keep English: brand names, tagline, pillar names, tier and product names, class and event names, station names, gym words (open gym, sauna, ice bath, coach, membership, day pass, drop-in). Key terms: mag-train, mag-recover, atleta, baguhan, biyahero, mga taga-CamSur, nakaplano, iaanunsyo pa, "/buwan". Figures identical to English. Every Filipino line is a draft until a native speaker checks it [GOV27]. | followed (draft); route set now includes first-visit, policies and three guide pages |
| Social (Instagram @basecampcamsur, Facebook basecampcamsur, X @basecampcamsur, TikTok @basecampcamsurph with no URL yet; no YouTube) | **No social posts are in any source.** The only social-style copy is the website gallery tiles in [CONTENT] gallery, e.g. "A new home for movement is taking shape in Camarines Sur." Plan: "Monthly build updates" before opening [GOV26]; the contact page promises "Build updates, training clips, and community news before we open." PROPOSED: same truth rules as the site; label renders and AI images inside the post; prefer dated real construction photos. | no source copy; rules PROPOSED |
| Enquiry replies and form messages | Existing lines: "Email, call, or message us. We reply within one business day." (`basecamp_FE/src/app/contact/page.tsx`); "Expected response: within one business day." and "Thanks, your inquiry is in. We'll reply by email." [UI]. PROPOSED: reply in the language the person wrote in; quote only published prices and keep availability beside them; no opening date or class times; sign "The BaseCamp CamSur team" (sourced form: "The BaseCamp CamSur founding team" [CONTENT]). A reply promise after every form and a Messenger link are [BENCH] recommendations (PROPOSED); WhatsApp only after the phone is confirmed (C18). | partly followed; rest PROPOSED |
| Governor / government briefings | Plain, numbers first, short tables, one page per topic. Head: "For the Governor's approval". Decisions as a numbered list. Scores and forecasts marked "* Estimate". Corrections stated openly. Prices in ₱. Internal vendor names are allowed here only. The briefings are the model for the plain style (gold lines 9–10). | followed [GOV26], [GOV27] |
| Partners, corporate and camps | Site wording is "Inquiry" ("Inquiry is for corporate off-sites, camps, group bookings, partnerships, and media." [ABOUT]). No partner copy exists. Name a partner only after the owner confirms it may be named; Villa Del Rey is an **owner call**. | followed; owner call |

### 5.1 Ten languages (3–4 Dec 2026)

- The public site, the member log-in, sign-up and password-reset pages and the account area exist in **10 languages**: English (EN), Filipino (FIL), Bikol (BCL), Cebuano (CEB), Korean (KR), Japanese (JP), Simplified Chinese (CN), Russian (RU), Portuguese (PT) and Spanish (ES) (`basecamp_FE/src/i18n/config.ts`).
- **English is the source.** Filipino has structured translations; the other eight are dictionary drafts (`basecamp_FE/src/i18n/locales/<language>/ui.json` and `site.json`). Every non-English language is a **draft pending native-speaker review** (open items 17 and 32). Do not describe any translation as reviewed or official.
- Same in every language (do not translate): "Train. Transform. Thrive.", the pillar names TRAIN / TRANSFORM / THRIVE, BaseCamp CamSur, tier and product names, and place names (Pili, Naga, Legazpi, Camarines Sur).
- Proposed facts keep their Proposed label in every language. New copy is written in English first, then added to every language's file; `basecamp_FE/scripts/check-locale-dicts.mjs` checks that none is missing.

## 6. Truth rules (non-negotiable)

- **Pre-launch.** Status in the first screen: "Now being built · Founding memberships open". No confirmed opening date, hours, class times, capacity or event dates exist: use only the Proposed values (R3) and say "Proposed" / "Panukala". No coach names exist; say "Coach TBA". [CONTENT], [HOME]
- **The availability flag wins** over page copy [CONTENT]. At launch: coached CrossFit-style classes, HYROX-style zone, open gym, commercial gym, outdoor training and running loop, Foundations, ice bath and sauna, mobility deck, corporate bookings. Massage and physiotherapy are planned pending providers. Everything else is "Planned" or "Phase 2" in the same sentence or card.
- **No invented proof:** coaches, reviews, ratings, member counts, partners, awards, certifications, measured specs. The founding counter ("X of 100 founding spots taken") is live data and starts at 0. The equipment list in [FAC] is a "Planned equipment fit-out", not a purchase record.
- **The timetable is a sample week** ("Early morning (time TBA)"). The current page uses "Sample week: times confirmed before opening"; no real class time, coach or capacity may be inferred.
- **Images:** every render and AI image is labelled. Shipped labels: "Concept render" / "AI-generated image"; Filipino "Render ng disenyo" / "AI-generated na larawan" (`basecamp_FE/src/i18n/ui-sections/facilities.ts`, [UI]). Station and step folders, the classes hero and gallery posts are covered by the automatic rule; the facility walkthrough is a concept render; the home hero says its illustrative footage source is unverified. Public labelling is resolved for those surfaces, while provenance for the home footage, editorial image set and other programme images remains open.
- **Recovery wording:** "supports recovery", "for relaxation", "post-training recovery". Never a medical outcome. Disclaimer, verbatim wherever advanced therapies or their prices appear: "Advanced therapies such as hyperbaric oxygen, cryotherapy and NAD+ IV therapy are planned, and require health screening. Consult your doctor before use. Nothing on this site is medical advice." [CONTENT] recovery.disclaimer. Filipino: "Ang mga advanced therapy gaya ng hyperbaric oxygen, cryotherapy at NAD+ IV therapy ay nakaplano pa lang, at nangangailangan ng health screening. Kumonsulta sa iyong doktor bago gumamit. Walang anuman sa site na ito ang medical advice." [FIL] ([GLOSS] item 10: needs the same legal review). The current recovery page and medical price-guide block receive this disclaimer; the audited station detail copy now describes setup and movement without injury-prevention or health-outcome promises.
- **Health screening and waiver:** "Check with a doctor before starting if you have a health condition, injury or pregnancy" and a health declaration and waiver "to be provided separately" (`basecamp_FE/src/app/terms/page.tsx`).
- **18+:** form consent, verbatim: "I'm 18+ and agree to be contacted by BaseCamp CamSur about this request." [UI]
- **Money:** exact current retail prices are approved/published under R1; founding terms follow R2. Plan, revenue, budget, cost and forecast money remains an "Estimate"; never invent figures.
- **Superlatives:** no "first", "only" or "no one else" claims without proof.
- **Partners and formats:** "built with" / "uses" for partners; "HYROX-style" / "CrossFit-style" for formats.
- **Placeholder data never published as real:** phone 0918-905-1234 (unconfirmed), operator legal name ("to be confirmed" on `basecamp_FE/src/app/privacy/page.tsx`), the developer message on /pay, the sample timetable as a real week.

**Proof we don't have yet (never claim):** coaches; reviews or ratings; member numbers; real facility photos; a confirmed opening date, hours or class times (Proposed ones may be quoted with the label); signed sponsors; HYROX or CrossFit affiliation; awards; certifications; measured installed specs beyond labelled design figures; confirmed camp or event dates (Proposed ones may be quoted with the label); any Villa Del Rey terms beyond "our partner stay" and its shuttle.

## 7. Gold-standard lines (verbatim)

1. "Now being built · Founding memberships open" — `basecamp_FE/src/app/page.tsx` (hero status, built from two strings)
2. "Fly into Naga or Legazpi. / Drive to Pili. / Train at BaseCamp." — `basecamp_FE/src/data/visit.ts` VISIT_GLANCE
3. "Lakes, forest, and mountains, not beaches." — `basecamp_FE/src/data/visit.ts` WHY_HERO
4. "Drop low. Drive hard. / Own every step. / Move the immovable." — `basecamp_FE/src/data/workout-details.ts` (sled push)
5. "Published rates will be reviewed after the first 90 days." — `basecamp_FE/src/content/defaults.ts` pricing.notes
6. "Five sauna or ice-bath sessions cost Php 2,000, against Php 2,250 at the single-session rate: a saving of Php 250, about 11%." — `basecamp_FE/src/content/defaults.ts` pricing.faq
7. "Freeze policies will be published before opening." — `basecamp_FE/src/content/defaults.ts` pricing.faq
8. "Mag-train nang todo. Mag-recover nang mas malalim. Mamuhay sa labas." — `basecamp_FE/src/i18n/fil/data/brand.ts` (draft)
9. "Approve the prices: ₱800 weekend day pass, ₱3,150 founding rate (30% off ₱4,500), founding cap of 100." — historical request in `soldoc/BaseCamp-Governor-Briefing-27Nov-updated.pdf` p.3; **resolved by R1–R2 on 2026-12-02**
10. "Correction to the earlier briefing: "40 of 47 tasks" should have read 41 of 48 (85%)." — `soldoc/BaseCamp-Governor-Briefing-27Nov-updated.pdf` p.3

### Lines to retire

| Line (verbatim) | Where | Action |
|---|---|---|
| "A gym, coached classes and recovery (cold plunge, sauna, therapy) in one place, in Camarines Sur, Philippines." | `basecamp_FE/src/app/page.tsx` hero lede (+ Filipino in `basecamp_FE/src/i18n/fil/phrases.ts`) | **Resolved 2026-12-02:** current copy names launch sauna/ice bath and keeps other therapy planned |
| Unverified national-first integrated-destination superlative | historical home copy (English and Filipino) | **Resolved 2026-12-02:** removed from current public source |
| "Southeast Asia's first Multi-Sport Training Village"; "First-mover"; "no destination in Southeast Asia yet delivers all three" | `basecamp_FE/src/content/defaults.ts`; `basecamp_FE/src/data/about.ts` | **Resolved 2026-12-02:** removed from current public source |
| "Race the floor. Compete every week." | `basecamp_FE/src/app/schedule/events/page.tsx` | **Resolved 2026-12-02:** current schedule is explicitly Planned/Sample |
| "Each station follows a 1 km run. Every station has a weekly coached class." | `basecamp_FE/src/data/workout-types.ts` | **Resolved 2026-12-02:** current copy says formats, coaches and times are TBC |
| "Night Games (HYROX-style) · weekly", "Friday Night Lights (CrossFit-style) · weekly", "Night runs · weekly" | `basecamp_FE/src/content/defaults.ts` home.afterDark | Retire "· weekly" or add "Planned": the schedule data marks all three planned |
| "Core tier · Most popular" | `basecamp_FE/src/content/defaults.ts` Athlete badge | **Resolved 2026-12-02:** current badge says "Recommended" |
| "Get a Book" | historical membership chooser copy | **Resolved 2026-12-02:** no public string remains; replacement is C6 |
| "Online payment isn't switched on yet. Add the PayMongo or PayPal keys to turn it on." | `basecamp_FE/src/app/pay/page.tsx` | **Resolved 2026-12-02:** visitors see launch status plus a request link; key instructions are staff-only |
| "Become an early member" linking to /contact | `basecamp_FE/src/app/about/design/page.tsx`, `basecamp_FE/src/app/about/the-build/page.tsx` | Retire the link target; point to /membership/founding [BENCH] |
| "Lift. Move. Sweat. / Three rooms to train. / All under one roof." | `basecamp_FE/src/app/facilities/training/page.tsx` | **Resolved 2026-12-02:** current copy describes two indoor rooms plus the outdoor zone and labels planned fit-out |
| "Every construction photo becomes content. Every design decision becomes a story." | `basecamp_FE/src/data/about.ts` BUILD.line (shown on /about/the-build) | Retire: internal marketing note [COMB] p.27 |
| "…in a world-class outdoor environment." / "seeking world-class training facilities" | `basecamp_FE/src/app/page.tsx`; `basecamp_FE/src/content/defaults.ts` personas (+ Filipino) | **Resolved 2026-12-02:** removed from current public source |
| Infrared copy that combined relaxation with unsupported medical/cleansing outcomes | historical `basecamp_FE/src/content/defaults.ts` copy | **Resolved 2026-12-02:** current copy describes an infrared heat session for relaxation |
| "Full-body LED therapy for cellular regeneration and inflammation." / "Pressurized oxygen therapy for healing and cellular recovery." | historical advanced-recovery copy | **Resolved 2026-12-02:** current copy describes the session, keeps Planned/screening and makes no outcome promise |
| "Leave with data showing you're fitter, stronger, and healthier." | historical `basecamp_FE/src/data/about.ts` EDGE copy | **Resolved 2026-12-02:** current testing copy is Planned and makes no outcome promise |
| "Our brand promise isn't marketing language: it's architectural and operational reality." / "Every brand claim is architectural reality." | historical about/facilities copy | **Resolved 2026-12-02:** current copy presents design intent and planned status |
| "Elite coaching" | historical camp-package copy | **Resolved 2026-12-02:** current package copy says facilitator/coaching details are confirmed before booking |
| "Basecamp CamSur" / "Basecamp" | `basecamp_FE/src/app/page.tsx` destination summary; `basecamp_FE/src/content/defaults.ts` gallery (×3); `basecamp_FE/src/i18n/ui.ts` ("Return to Basecamp and keep exploring.") | Retire the spelling; use "BaseCamp" |

## 8. Never print (public copy and image prompts)

| Name / phrase | Why |
|---|---|
| Thanyapura, Tiger Muay Thai, Unit 27, Body Factory Bali, Wanderlust Fitness Village, Club La Santa, Playitas, Othership, Third Space, OMMO Athletica, Fitness First, Anytime Fitness, Cedo Wellness, Remedy Place, Equinox, 1Rebel, Barry's, SoulCycle, Psycle, Bay Club, Life Time, F45, Solidcore, Orangetheory, David Lloyd, SHA Wellness Clinic, Lanserhof | Never: benchmark and competitor brands from [COMB]/[BENCH]; internal reference only. No comparison with them ("better than X") and no "the Phuket of…" lines |
| Vercel, Upstash, PayMongo, PayPal (as vendors), Cloudinary, Claude, Next.js | Never in marketing: internal tech and vendor names; allowed only in internal briefings |
| CWC / VisitCamSur | Not a competitor to attack; naming or cross-linking it is a PROPOSED idea [BENCH], owner call |
| 0918-905-1234 / +639189051234 | Not confirmed: equals the admin help-text example (C18) |
| ₱850, ₱3,200, "29%", cap "50–150" | Never: superseded figures [GOV27] |
| Developer and staff messages ("Add the PayMongo or PayPal keys…") | Never shown to visitors |
| Zone 6 (storage & staff) | Never public, per the comment in [FAC] |

## 9. Source conflicts

| # | Topic | Source A says | Source B says | Status |
|---|---|---|---|---|
| C1 | Price approval | [GOV27]: Step 2 prices "for your approval" | Owner correction R1 approves every exact price in the current list | **Resolved 2026-12-02:** use "Published rate(s)" |
| C2 | Founding offer wording | Older [CONTENT]/FAQ copy also offered a lifetime alumni rate | Owner correction R2: Php 3,150 for each of the first six paid months, cap 100, no lifetime rate | **Resolved 2026-12-02:** R2 wins |
| C3 | Indoor or outdoor | [CONTENT] home.stats: "Dedicated outdoor training facility" (673 m²) | `basecamp_FE/src/app/facilities/training/page.tsx`: "All under one roof." | owner call; do not use either as settled |
| C4 | Recovery at launch | [CONTENT]/[FAC]: ice bath + sauna at launch; plunge, hyperbaric, cryo, NAD+ planned | [HOME] lede names cold plunge; [FAC] ROOMS show plunge pools and hyperbaric with no "Planned" label | claims authority wins; page copy is a fix |
| C5 | Early-access CTA labels | "Join early access" opens paid plans [HOME] | "Become an early member" (founding), "Join the early access list" and "Join now" (form) [ABOUT], [UI] | owner call; mapping in 2.3 is PROPOSED |
| C6 | Replacement for "Get a Book" | [COMB] p.27: "Buy a class pack" | [BENCH]: "Choose" or "Book" | owner call; retire "Get a Book" either way |
| C7 | Image labels | [COMB] p.26: "Artist's impression" / "Illustrative image" | Shipped code: "Concept render" / "AI-generated image" ([GOV27] "AI images labelled" done) | owner call (code vs docs); shipped labels in use |
| C8 | Price format | Site: "Php 3,150" and "3,150 Php" (`basecamp_FE/src/content/format.ts`, `basecamp_FE/src/components/membership/Money.tsx`) | [GOV27] and JSON-LD: "₱3,150" | owner call; "₱" PROPOSED |
| C9 | Reply promise | Site: "We reply within one business day." / "We aim to reply within one business day." | [BENCH]: "we reply within 24 hours; if not, WhatsApp us" on every form; success messages for early access and booking give no time | owner call; whether the team can meet it is **[TO CONFIRM]** |
| C10 | Brand name spelling | [BRAND] `SITE_NAME` "BaseCamp CamSur" | "Basecamp" in [HOME], [CONTENT] gallery, [UI], [FIL] | SITE_NAME followed; strays are fixes (PROPOSED) |
| C11 | "Become an early member" target | Founding page and home go to /membership/founding | /about/design and /about/the-build go to /contact | [BENCH] fix; PROPOSED |
| C12 | Camps | [CONTENT]: "Inquiry only" | [LP] "Book a camp"; checkout accepts a deposit [BENCH] | owner call |
| C13 | Filipino "class" vs "klase" | [GLOSS]: "class" throughout | [FIL] phrases.ts: "Explore all classes" → "Tingnan lahat ng klase" | owner call (native reviewer) |
| C14 | Stale glossary figures | [GLOSS] item 1: 29%, Php 3,200, Php 850, cap "50 to 150" | [GOV27] and current [FIL] content: ₱800, ₱3,150, 30%, cap 100 | GOV27 wins; glossary note is out of date |
| C15 | "Not a gym" line | [CONTENT] differentiators: "Not a gym. Not a resort. A new category." | [CONTENT] story: "Not a gym. Not a spa. Not a camp. Not a resort." | owner call on which form to keep |
| C16 | Unused brand constants | [BRAND] `SHORT_LINE`, `PROOF_ROW` defined | Not rendered on any page; PROOF_ROW "Professional operations", "Authentic community" cannot be shown before opening | owner call |
| C17 | Spelling | American in most copy (inquiry, traveler) | British strays: "socialise", "stabilising", "enquiry" (privacy/terms) | American PROPOSED |
| C18 | Phone and WhatsApp | [CONTENT] 0918-905-1234, used for "Call now" and WhatsApp | [BENCH]: equals the admin help-text example; neighbour club lists +63 918 905 2392 | **[TO CONFIRM]**; do not print |
| C19 | Station photos | [GOV27] asked the team to confirm whether station photos are AI | Current `ai-image.ts` treats station and step folders as AI until provenance is supplied | **Resolved for public labelling 2026-12-02; provenance remains unknown** |
| C20 | Weekly night events | [CONTENT] afterDark: "· weekly" | [CONTENT] schedule.recurring: availability "planned" | data wins; copy is a fix |
| C21 | HYROX status | [GOV26]/[GOV27] list a HYROX partnership as a market step | No agreement in any source | not held; never claim |
