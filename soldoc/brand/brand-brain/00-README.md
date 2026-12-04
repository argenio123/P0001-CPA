# BaseCamp CamSur Brand Brain: setup guide

Lives in `soldoc/brand/brand-brain/` (under `C:/code/project_september_2026_to_present/P0001-CPA`). These are the knowledge files for a Claude Project, so every chat started there already knows what BaseCamp CamSur is, how it looks and sounds, who it is for and what it may and may not claim. Built 2026-12-02 from the Governor briefings (26 and 27 Nov 2026), the 27 Nov progress report, the 26 Nov combined website reports, the frozen 1 Dec site benchmark and the current `basecamp_FE` working tree. BaseCamp is **pre-launch**: no opening date, coaches, members, reviews or real facility photos exist. The owner approved the exact existing price list on 2026-12-02; those figures are **Published rates**, not Proposed. Unclear facts still carry `[TO CONFIRM]` and are listed under Open items.

## The 7 knowledge files

| File | What it gives Claude |
|---|---|
| `04-the-basecamp-system.md` | **Read first.** What BaseCamp is: coached training + recovery, with camps and stays planned; who does what; what is at launch vs planned vs phase 2; may / never say; the plan in short |
| `01-brand-kit.md` | Logo (crest, three files), colour tokens with hex, type (Gretaros, Poppins, Geist), UI rules, imagery and labelling, 3 image-generation briefs, conflicts |
| `02-voice-rules.md` | Traits, locked lines (English and Filipino), CTAs per surface, words we never say, formatting, channel notes, truth rules, gold-standard lines and lines to retire |
| `03-brand-dna.md` | The six DNA lines (PROPOSED), customer segments, problem, offer, competitor landscape (internal), proof we have and don't have, open decisions |
| `05-thanyapura-design-reference.md` | The design benchmark: scores of 13 sites (1 Dec), what to match and beat, ideas to take (PROPOSED), proof we don't have yet, owner decisions. **Names benchmark brands: never named in public copy.** |
| `06-claims-and-compliance.md` | Health and recovery wording, HYROX and CrossFit trademark rules, price and image labels, privacy (RA 10173), who signs off, pre-publish checklist |
| `00-README.md` | This index: setup, project instructions, source register, open items, changelog |

Also here: `brain.json` (manifest for audits and rebuilds), `mindmap.json` and `BaseCamp-CamSur-Brand-Brain-mindmap.svg`, `BaseCamp-CamSur-Brand-Brain.pdf` (or `.html` if no PDF could be made), and `_sources/2026-12-01-site-benchmark-report.json` (a kept copy of the 1 Dec benchmark data, whose original sat in a temporary folder).

## Set it up (5 minutes)

1. **Project:** Claude → Projects → New project → "BaseCamp CamSur Brand Brain".
2. **Brand kit:** upload `01-brand-kit.md` and the logos: `basecamp_FE/public/images/brand/basecamp-camsur-logo-white.png` (on-site crest), `basecamp_FE/public/images/brand/basecamp-camsur-logo-black.png`, `basecamp_FE/public/images/brand/basecamp-green-logo.png` (crest with the "TRAIN · TRANSFORM · THRIVE" ribbon). No brand book file exists in either folder (see Open item 21).
3. **Voice:** upload `02-voice-rules.md`. Optional: `basecamp_FE/src/i18n/fil/GLOSSARY.md` for Filipino work.
4. **Brand DNA:** upload `04-the-basecamp-system.md` and `03-brand-dna.md`.
5. **Knowledge:** upload `05-thanyapura-design-reference.md` (internal only: names competitors) and `06-claims-and-compliance.md`.
6. **Plan and status:** upload `soldoc/BaseCamp-Governor-Briefing-27Nov-updated.pdf` (plan and calendar authority) and `soldoc/BaseCamp-Progress-Report.pdf`. Both are **internal**. The 2026-12-02 owner corrections in `brain.json` supersede the briefing only on the existing price list and founding-offer terms. No business plan, roadmap or range document exists yet.
7. **Project instructions:** paste the block below.

```
You are BaseCamp CamSur's in-house creative team. BaseCamp CamSur: Southeast Asia's Performance Playground. Train. Transform. Thrive.
The product: a purpose-built training and recovery destination being built in the Capitol Complex, Pili, Camarines Sur, Philippines: a coached gym (HYROX-style and CrossFit-style classes, open gym, strength floor, outdoor zone and running loop) with a recovery level (sauna and ice bath at launch, more planned), and training camps with partner stays planned for phase 2. It is PRE-LAUNCH.
Before writing or designing anything, follow the project files: 04-the-basecamp-system (what the product is; read first), 01-brand-kit, 02-voice-rules, 03-brand-dna, 05-thanyapura-design-reference (design benchmark; internal only), 06-claims-and-compliance (health, trademark, price and image wording).
Rules: American spelling, plain and direct, short sentences; confident and energetic, never hype. The brand name is "BaseCamp CamSur". Write English and, when asked, everyday Philippine Taglish per the glossary; the tagline "Train. Transform. Thrive." stays in English in every language.
Never invent or silently alter prices, dates, opening hours, class times, coaches, members, reviews, ratings, partners, specs or results. Use only the exact approved price list, call those figures "Published rates", and keep the amount, currency, unit, inclusion and availability together. The founding offer is Php 3,150 for each of the first six paid membership months (30% off Php 4,500), capped at 100 founding members; no lifetime alumni rate. Anything planned or phase 2 is labelled "Planned" or "Phase 2" in the same sentence. Partners are "with" a named business only once the owner confirms the name; nothing is signed.
Never write: official HYROX, HYROX partner, HYROX affiliate, HYROX training club, CrossFit affiliate, CrossFit box (use "HYROX-style" and "CrossFit-style"), official partner, endorsed by, world-class, Most popular, now open, all under one roof, guaranteed results, cures, heals, detox, pain relief, cellular regeneration, "the Philippines' first" or "Southeast Asia's first".
Never name these in public text or image prompts: Thanyapura, Tiger Muay Thai, Unit 27, Body Factory Bali, Wanderlust Fitness Village, Club La Santa, Playitas, Othership, Third Space, OMMO Athletica, Fitness First, Anytime Fitness, Cedo Wellness, Gold's Gym, Remedy Place, Equinox, 1Rebel, Barry's, SoulCycle, Psycle, Bay Club, Life Time, F45, Solidcore, Orangetheory, David Lloyd, SHA Wellness Clinic, Lanserhof. Never compare BaseCamp with any of them.
Every AI image is labelled "AI-generated image" and every render "Concept render". Imagery is set in Pili, Camarines Sur: freshwater lakes, forest and mountains, not beaches; raw concrete, natural timber, local stone, steel and warm wood.
If a fact is not in the files, ask me instead of guessing.
```

## Current source documents (2026-12-04)

| Document | Path | Status |
|---|---|---|
| Owner commercial-term corrections, 2 Dec 2026 | `soldoc/brand/brand-brain/brain.json` → `corrections` R1–R2 | **Current commercial authority:** exact existing prices approved/published; founding Php 3,150 for the first six paid months, cap 100; no lifetime rate |
| Governor briefing, 27 Nov 2026 (updated) | `soldoc/BaseCamp-Governor-Briefing-27Nov-updated.pdf` | **Current plan and calendar authority.** Its request to approve prices is historical and superseded by R1–R2; Step 1 → 2 → 3 remains current |
| Progress report, 27 Nov 2026 | `soldoc/BaseCamp-Progress-Report.pdf` | Current: task status (49 of 61) and what waits on the owner |
| Re-rate round 4, 4 Dec 2026 | `soldoc/benchmark/BaseCamp-Site-Benchmark-Rerated-2Dec-r3-data.json` (+ `.html`, + `soldoc/benchmark/BaseCamp-Site-Benchmark-Rerated-4Dec-r4.pdf`) | **Current benchmark authority:** 98/150, rank 6 of 13 (level with Club La Santa), 9 of 15 targets met, code score at commit 51af08c. Its `before_after` block keeps round 3 (2 Dec: 94/150, rank 8, 7 targets) as the "before" column |
| Remediation benchmark data, 2 Dec 2026 | `soldoc/benchmark/BaseCamp-Site-Benchmark-Remediation-2Dec-data.json` | Superseded for BaseCamp's scores by the round 3 re-rate (84/150 baseline) |
| Site benchmark data, 1 Dec 2026 | `soldoc/brand/brand-brain/_sources/2026-12-01-site-benchmark-report.json` | **Frozen historical baseline and competitor evidence**; retained unchanged |
| Combined website reports, 26 Nov 2026 | `soldoc/BaseCamp-Combined-Reports.pdf` | Current, only the benchmark method, the top-10 rationale and the navbar/homepage recommendations |
| Governor briefing, 26 Nov 2026 | `soldoc/BaseCamp-Governor-Briefing.pdf` | Current, only the "Winning the market" before/at/after-opening sequence and the measures of success (page 3) |
| Site content and data (working tree audited 4 Dec 2026, `dev` at 51af08c) | `basecamp_FE/src/content/defaults.ts`, `basecamp_FE/src/data/`, `basecamp_FE/src/app/` | **Claims and implementation authority**, using each item's availability flag (at-launch / planned / phase-2) |
| Identity tokens and logos (`dev` branch) | `basecamp_FE/src/app/globals.css`, `basecamp_FE/src/app/fonts.ts`, `basecamp_FE/public/images/brand/` | **Identity authority** (last resort: no brand book in the repo) |
| Filipino glossary (`dev` branch) | `basecamp_FE/src/i18n/fil/GLOSSARY.md` | Current for Filipino terms; its item 1 price note is out of date |
| Site brand constants | `basecamp_FE/src/data/brand.ts` | Current: tagline, positioning line, address |

Read the current `basecamp_FE` working tree for implementation status. Use `git -C basecamp_FE show dev:<path>` only when the historical 27 Nov baseline is explicitly needed.

**Superseded (do not use as a source):**
- `soldoc/BaseCamp-Governor-Briefing.pdf` (26 Nov): replaced by the 27 Nov updated briefing on prices (₱850, ₱3,200, "29%"), task counts and scores. Its market sequence still holds (see above).
- `soldoc/BaseCamp-Combined-Reports.pdf` (26 Nov): replaced on scores and progress by `soldoc/BaseCamp-Progress-Report.pdf` (27 Nov), and on the competitor set and BaseCamp's current state by the 1 Dec benchmark. Its founding cap "50–150" is replaced by the approved cap of 100.
- `soldoc/BaseCamp-Governor-Briefing-27Nov.pdf`: not a separate source; byte-identical to the 27 Nov updated file (same MD5). Cite the updated file.
- `new_basecamp/` and `wt_backup/` (not in the repo): older copies of the site; not sources.
- The scratch extract folder and `report.json` in the session's temporary folder (outside the repo): working copies only; the kept copy is in `_sources/`.

## Step 5: start creating (starter prompts)

1. "Using 04 and 02, write an Instagram caption (English, then Taglish) announcing that founding memberships are open. Pre-launch; use the published Php 3,150 rate for each of the first six paid months; cap 100; no dates."
2. "Write the /visit/camps package page outline from 05 section 5 and 04 section 4. Camps are phase 2 and inquiry only: use only published prices and mark every item Phase 2."
3. "Review this page copy against 02 (voice), 04 (may / never say) and 06 (claims checklist). List every line to fix and why." (paste the copy)
4. "Write a first-visit guide for /visit/first-visit: five numbered steps, what to bring, health questions. Use only facts from 04; mark anything we don't know [TO CONFIRM]."
5. "Brief an AI image for the home page using the image briefs in 01 section 5. Include the label it must carry."
6. "Draft the recovery safety box for /facilities/recovery using 06. Flag what needs a medical adviser."
7. "Write a one-page Governor update in the style of the 27 Nov briefing: plain, numbers first, every estimate labelled."
8. "Turn the open items in 00-README into a short question list for the owner, grouped by who can answer."
9. "Using 05, score this new page against the 15 benchmark dimensions and the review checklist in section 7." (paste the page)

## Proposed agent team (PROPOSED: not created)

Step 7 of the build: a small project agent team would keep this brain in line as plans change. Per this run's scope no agent files were written to .claude/agents; the owner decides whether to create them.

| Agent (PROPOSED) | One-line role |
|---|---|
| `basecamp-brand-guardian` | Keeps voice, claims, names, visual rules, image labels and the never-print list consistent; owns 00–03 |
| `basecamp-business-analyst` | Keeps the brain in line with the Governor briefings, approved prices, the opening date and any future plan or roadmap |
| `basecamp-buyer-advocate` | Reviews pages and offers as the three buyer groups in 03 (local athletes, Manila and domestic weekenders, international travellers) would see them |
| `basecamp-coach-programmer` | Domain expert on HYROX-style and CrossFit-style programming, class formats, levels and safe progressions; owns the training side of 04 |
| `basecamp-recovery-safety-reviewer` | Domain expert on sauna, cold exposure and planned advanced therapies: screening, safety wording and the health-claims rules in 06 |

Each would share one "How you work" block (core product facts, edit protocol returning JSON edits, never writing files) as set out in the brand-brain skill's references/agent-team.md (outside the repo).

## Open items to confirm

Numbered and dated. New items take the next number; resolved items are marked **resolved <date>: <answer>**, not deleted.

1. **Price approval (2026-12-02) — resolved 2026-12-02:** the owner approved every exact price already present in the current price list. Call them **Published rates**. Approval does not authorize a new amount, a changed unit or a claim that a planned item is available. Recorded as `brain.json` correction R1. Files: 04, 02, 03, 05, 06.
2. **Founding offer wording (2026-12-02) — resolved 2026-12-02:** 30% off the published Php 4,500 Athlete rate = Php 3,150 for each of the member's first **six paid membership months**, capped at **100** founding members. No lifetime alumni rate. Recorded as `brain.json` correction R2. Files: 04, 02, 03, 05, 06.
3. **Outdoor facility vs "All under one roof" (2026-12-02) — resolved 2026-12-02:** two indoor training rooms plus the 673 m² outdoor training zone; do not claim all under one roof. Files: 04, 02, 06.
4. **Phone number (2026-12-02):** 0918-905-1234 equals the admin help-text example; the neighbouring pickleball club lists +63 918 905 2392. Do not publish until confirmed. Files: 04, 02.
5. **Operator legal name, NPC registration, privacy officer, retention periods (2026-12-02):** all "to be confirmed" on /privacy. Files: 04, 06.
6. **HYROX status (2026-12-02):** none held; a partnership or affiliate programme is only a market aim in the briefings. Confirm if one is ever signed. Files: 04, 06, 05.
7. **Recovery on day one (2026-12-02) — resolved 2026-12-02:** launch scope is sauna and ice bath; advanced modalities, massage and physiotherapy stay Planned with providers/screening TBC. Final operating limits and installed-equipment evidence remain open elsewhere. Files: 04, 06, 02.
8. **Villa Del Rey stay and shuttle (2026-12-02) — resolved 2026-12-02:** the owner approved naming Villa Del Rey as partner stay and shuttle (correction R4). Files: 04, 03, 02, 06.
9. **Unlabelled pictures and video (2026-12-02, partly resolved):** station/step folders, gallery posts and `basecamp_FE/public/images/programs/classes-hero.jpg` are labelled as AI; the facilities walkthrough is labelled as a concept render; the home hero says its illustrative footage source is unverified. Still open: provenance/labels for some `basecamp_FE/public/images/programs/program-*.webp` and other editorial images, plus the home-video source record. Files: 01, 06.
10. **Opening date and hours (2026-12-02):** none set. **Proposed 2026-12-02 (R3):** opening day Sat 6 Mar 2027 and zone hours, awaiting sign-off. Files: 04.
11. **Class times, coaches, capacity (2026-12-02):** timetable is a generated sample week; no coach named. **Proposed 2026-12-02 (R3):** a fixed 23-session week with times and class sizes replaces the sample; coaches still TBC. Files: 04, 05.
12. **Camps: enquiry only or online deposit (2026-12-02) — resolved 2026-12-02:** camps are Phase 2 and inquiry-only. Published package prices may be quoted, but dates, spots, stay/provider and final inclusions are confirmed in the response; a request is not a reservation. Files: 04, 05.
13. **Cancellation, freeze and refund terms (2026-12-02, partly resolved):** `basecamp_FE/src/app/membership/policies/page.tsx` now publishes the enforced 14-day booking window, 15-minute checkout hold and 12-hour eligible-class cancellation cutoff. No-shows, membership freezes, non-class refunds and participation age remain `[TO CONFIRM]`. **Proposed 2026-12-02 (R3):** no-show pause, 30-day notice, 1-3 month freeze, day-pass move, refund if BaseCamp cancels, ages 16+/18+ recovery, pending legal review. Files: 05, 06.
14. **Open-gym prices (2026-12-02):** Local Basic ₱2,500 (staffed hours) vs Monthly Pass ₱3,500 (all hours): explain or align. Files: 04.
15. **"First" claims (2026-12-02) — resolved 2026-12-02:** unverified Philippines/Southeast Asia superlatives were removed from current public source and remain banned unless independently evidenced and approved. Files: 02, 03, 06.
16. **Badges and present-tense lines (2026-12-02, partly resolved):** "Most popular", "Compete every week", developer payment text, superlatives, unsupported class-result promises and "Elite coaching" were removed or status-labelled in the current tree. Still open: the home after-dark highlight's unqualified "· weekly", the internal construction-content line and any future promise of staff, availability or measured outcomes. Files: 02, 03, 06.
17. **Filipino translation (2026-12-02):** draft; native-speaker review pending; "class" vs "klase" inconsistent. Files: 02.
18. **Province's public role (2026-12-02):** briefings go to the Governor, but no source says how to describe the province's role (owner, operator, host). Files: 04, 06.
19. **Brand name spelling (2026-12-02):** "BaseCamp CamSur" (site name) vs "Basecamp CamSur" / "Basecamp" in some copy. Files: 02, 03.
20. **DNA lines (2026-12-02):** the six lines in 03 are drafted by Claude (PROPOSED); approve or rewrite. Also: lead with three customer groups or five; whether a digital-nomad long-stay product exists; founder names. Files: 03.
21. **Brand book (2026-12-02):** code comments cite a "brand book 2026" (layouts, screens, photography brief); the file is in neither folder. Supply it; until then the code tokens are the identity authority. Files: 01.
22. **Visual system choices (2026-12-02):** logo green #617861 vs token Olive #555d45; three lime values; #000 vs Ink #151713; three headline faces; no radius rule; which crest leads; "Signal only on Ink" not followed. Files: 01.
23. **Gretaros licence (2026-12-02):** no licence record; confirm before print, signage or merchandise. Files: 01.
24. **Health wording in current copy (2026-12-02, partly resolved):** infrared, hyperbaric, red-light, related price copy and station details now describe sessions/setup without medical outcomes or injury-prevention promises; advanced items are planned and the recovery/price surfaces show the disclaimer. Still open: legal/medical review of both disclaimer languages and final operating safety limits. Files: 06, 02.
25. **Price format (2026-12-02):** "Php 3,150" on the site vs "₱3,150" in briefings; 02 proposes "₱" for new copy. Files: 02.
26. **CTA labels (2026-12-02; retire "Get a Book"):** "Join early access", "Become an early member", "Join the early access list", "Join now" for one action; "Get a Book" replacement ("Buy a class pack" vs "Choose"/"Book"). Files: 02.
27. **Unused Bali / Phuket / CamSur comparison (2026-12-02):** `basecamp_FE/src/data/about.ts` EDGE; publishing it would break the never-compare rule. Files: 05, 03.
28. **Equipment list (2026-12-02, status clarified):** `basecamp_FE/src/app/facilities/training/page.tsx` now publishes the list as an **Approved design target** and a **planned equipment fit-out**, explicitly not an installation claim; counts are to be verified before opening. What has actually been bought or installed remains `[TO CONFIRM]`. Files: 04.
29. **Neighbour venue (2026-12-02):** cross-linking with CWC / VisitCamSur or listing a "Train + Stay" package there is a PROPOSED idea. Files: 04, 05.
30. **Benchmark names in code comments (2026-12-02):** two code comments in `basecamp_FE/src/components/SocialGallery.tsx` and `basecamp_FE/src/styles/home.css` name a benchmark brand. Not shown to visitors; remove when convenient. Files: 00.
31. **Benchmark report inconsistencies (2026-12-02):** which sites hold official HYROX club status (decisions list vs competitor cards), how many sites rank above the reference, and the "26–41%" vs "about 41%" price gap. Internal only. Files: 05.
32. **Eight new languages (2026-12-04):** Bikol, Cebuano, Korean, Japanese, Chinese, Russian, Portuguese and Spanish are machine-assisted drafts on every public page and the member pages; native-speaker review pending (Bikol and Cebuano first). Files: 02.
33. **Phone evidence (2026-12-04):** the cause of the top bar missing from automated phone screenshots is fixed (commit 51af08c), but no clean phone capture or real-phone test exists yet; the benchmark keeps Mobile at 6 until one does. Files: 01.

## Mind map

`BaseCamp-CamSur-Brand-Brain-mindmap.svg` (from `mindmap.json`). No Miro board was made.

## Changelog

- 2026-12-04 Update (round 4): folded in the 3–4 Dec site work on the `dev` branch (commits 9bb5f27 to 51af08c): ten languages (drafts), timetable On now / Next up and 4-week view, a page and sign-up form per race, day-by-day camp plans, drive times and a sourced week-in-Pili Estimate, FAQ to 40 and guides to 20, password reset, automatic tests and an accessibility pass. Owner layout decisions recorded in 01 §4.1 (no Book/Prices in the header, founding count only in the founding section, no "Who are you?", no footer language or station lists, no FAQ numbers); accessibility rules in 01 §4.2; languages in 02 §5.1; may-say lines in 04 §6; accessibility and estimate wording in 06 §6.1. New benchmark authority: round 4 re-rate, 98/150, rank 6 of 13 (before: 94/150, rank 8). New open items 32 and 33. PDF and mind map rebuilt.

- 2026-12-02 Update (round 3): owner approvals folded in as corrections R3 (draft missing operating facts as **Proposed**, labelled in the same line, kept out of JSON-LD) and R4 (Villa Del Rey may be named as partner stay and shuttle; station class length 45-60 min confirmed; camps enquiry only). Open items 8 resolved; 10, 11 and 13 now carry Proposed values awaiting sign-off. New current benchmark source: round 3 re-rate, 94/150, rank 8 of 13. Files 00, 02, 03, 04, 06 and brain.json edited. The PDF was not rebuilt in this update (no browser use, at the owner's request) and still reflects the 84/150 state.

- 2026-12-02 Final remediation result registered: **84/150; 5 of 15 requested dimension targets met; Mobile 6**. The hardened audit passed 78/78 routes at 390×844, EN/FIL hamburger interactions passed and the phone hero video stayed suppressed. Two of eight representative headless screenshots intermittently omitted fixed-header compositor layers; although DOM/menu evidence and the same shared header on other captures suggest a capture artifact, visual proof was not consistently clean enough to award Mobile 7. `soldoc/benchmark/BaseCamp-Site-Benchmark-Remediation-2Dec-data.json` is current; the 1 Dec `_sources` JSON remains the frozen historical/competitor baseline.
- 2026-12-02 Owner approval reconciled: the current exact price list is published/approved; founding is Php 3,150 for the first six paid membership months (30% off Php 4,500), cap 100, with no lifetime alumni rate. Kept BaseCamp pre-launch and left opening, hours, schedules, coaches, partners, dates and unresolved operating terms TBC. Reconciled the current working tree: first-visit and Manila/Singapore/Jakarta guides exist in EN/FIL; `basecamp_FE/src/app/membership/policies/page.tsx` publishes enforced booking rules while open terms stay TBC; camps are Phase 2/inquiry-only; planned equipment/recovery wording and medical/affiliation/claim cleanup landed; station/step/classes-hero/gallery/facility media are publicly labelled and the home video says its source is unverified. Remaining programme/editorial media provenance stays open.
- 2026-12-02 Built from the 26 and 27 Nov Governor briefings, the 27 Nov progress report, the 26 Nov combined reports, the 1 Dec site benchmark and the `basecamp` dev branch (Build). Kit, voice, DNA and the design benchmark were drafted by parallel subagents from one shared brief; system file, claims file, index and manifest written directly. Agent team proposed, not created.
