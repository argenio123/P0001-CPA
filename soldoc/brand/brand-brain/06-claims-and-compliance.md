# 06 — BaseCamp claims and compliance (regulated wording)

How to use it: this file sets the wording rules for health and recovery claims, trademarks (HYROX, CrossFit), prices, images, privacy and age. Every other file defers to it on these points. It does not give legal advice. Every legal text on the site is a **draft pending a lawyer's review** [GOV27]. Owner corrections R1–R2 approve the exact existing price list and founding terms only; they do not approve a new health, legal, partner, staffing, opening or availability claim.
Read `04-the-basecamp-system.md` first. Written 2026-12-02.

Source keys:
[CONTENT] `basecamp_FE/src/content/defaults.ts` (recovery.modalities `medicalNote`, recovery.disclaimer, pricing notes) ·
[FIL] `basecamp_FE/src/i18n/fil/content.ts` ·
[PRIV] `basecamp_FE/src/app/privacy/page.tsx` ·
[TERMS] `basecamp_FE/src/app/terms/page.tsx` ·
[IMG] `basecamp_FE/src/components/ui/ai-image.ts` and `basecamp_FE/src/i18n/ui.ts` (labels) ·
[GOV27] `soldoc/BaseCamp-Governor-Briefing-27Nov-updated.pdf` ·
[PROG] `soldoc/BaseCamp-Progress-Report.pdf` ·
[BENCH2] `soldoc/benchmark/BaseCamp-Site-Benchmark-Remediation-2Dec-data.json` ·
[BENCH] `soldoc/brand/brand-brain/_sources/2026-12-01-site-benchmark-report.json` (frozen historical baseline).
Read site files from the current working tree; use [BENCH2] for current remediation state and [BENCH] only for the frozen 1 December baseline and competitor evidence.

## 1. Words we can't use, and why

| Word / claim | Why | Use instead | Status |
|---|---|---|---|
| "heals", "for healing", "cures", "treats" (any condition) | Medical claim; no clinical service or licence in any source | "used for recovery between sessions"; "follows appropriate screening" | Never use; removed from the audited current public content on 2026-12-02 |
| "detox", "detoxification", "pain relief" | Health claim with no evidence in sources | "heat session for relaxation" | Never use; removed from the audited current public content on 2026-12-02 |
| "cellular regeneration", "cellular recovery", "inflammation" (as an outcome) | Physiological claim with no evidence | Describe the session, not the effect | Never use; removed from the audited current public content on 2026-12-02 |
| "guaranteed results", "prove results", "leave fitter" as a promise | Outcome promise; testing is **planned**, not running | "Planned: baseline testing on arrival and before you leave" | Not until testing exists and results are measured |
| "official HYROX", "HYROX partner", "HYROX affiliate", "HYROX training club" | No status held; HYROX is another company's trademark | "HYROX-style training", "HYROX race stations" | Never. A partnership is only a market aim [GOV27] |
| "CrossFit affiliate", "CrossFit box", "CrossFit gym", bare "CrossFit" for our classes | Trademark; no affiliation | "CrossFit-style" | Never; current public class/facility wording uses "CrossFit-style" |
| "official partner", "endorsed by", "in partnership with" (any named business) | No agreement signed in any source | "built with" / "with" only after owner confirms the name may be used | Never without a signed agreement |
| An invented, unpublished or silently changed price | The owner approved the exact existing list only | "Published rate" plus its exact amount, currency, unit, inclusion and availability | Never invent or alter; current list approved under R1 |
| "Now open", an opening date, opening hours | Proposed only (R3): opening day 6 Mar 2027 and zone hours | "Now being built"; "Proposed opening day: Saturday 6 March 2027" | "Now open" never; dates and hours only with "Proposed" in the same line, and never in JSON-LD, until the owner confirms |
| "The Philippines' first…", "Southeast Asia's first…" | Unverified superlative | Describe what it combines | Owner call: back it with evidence or soften [BENCH] |

## 2. Wording to reuse for common claims (sourced from the site; legal review pending)

| Topic | Line in use (verbatim) | Source |
|---|---|---|
| Medical disclaimer, English | "Advanced therapies such as hyperbaric oxygen, cryotherapy and NAD+ IV therapy are planned, and require health screening. Consult your doctor before use. Nothing on this site is medical advice." | [CONTENT] recovery.disclaimer |
| Medical disclaimer, Filipino (draft) | "Ang mga advanced therapy gaya ng hyperbaric oxygen, cryotherapy at NAD+ IV therapy ay nakaplano pa lang, at nangangailangan ng health screening. Kumonsulta sa iyong doktor bago gumamit. Walang anuman sa site na ito ang medical advice." | [FIL] recovery.disclaimer |
| Prices | "Published rates will be reviewed after the first 90 days." | [CONTENT] pricing.notes; R1 |
| Currency | "All prices in Philippine Peso (PHP) with USD approximations at Php 58 = US$1." | [CONTENT] pricing.notes |
| Visitor rates | "Drop-in and day-pass rates may be higher on weekends, long weekends and peak travel periods." | [CONTENT] pricing.notes |
| Trademarks | "Other names mentioned on the site, such as training formats and brands, belong to their owners. Mentioning them does not mean those owners endorse or are affiliated with BaseCamp CamSur" (affiliations "to be confirmed") | [TERMS] |
| Age | "You must be 18 or older to send a booking request, create an account or pay online." | [TERMS] |
| AI image label | "AI-generated image" (Filipino: "AI-generated na larawan") | [IMG] |
| Render label | "Concept render" (Filipino: "Render ng disenyo") | [IMG] |

Rules that follow:
- Put the medical disclaimer next to every mention of hyperbaric, cryotherapy or NAD+, including the price guide. **Implemented in the current price components; preserve on every future surface.**
- Planned recovery items carry "Planned" on each item, not only on the group. **Implemented in the current recovery and price components; preserve on every future surface.**
- The current recovery page carries conservative sauna/cold-use guidance and a starter contrast-use guide. Final participation age, operating temperatures/capacities, staff procedure and clinical sign-off remain **[TO CONFIRM]**; do not turn the guide into a medical prescription.

## 3. Images and video

| Rule | Status | Source |
|---|---|---|
| Every AI/editorial image shows "AI-generated image"; every architectural render shows "Concept render" | Followed for generated, station, step, classes-hero, gallery and facility paths in the current tree | [IMG], [BENCH2] |
| AI images and renders live in the folders or explicit paths the label rule checks (`/generated/`, programme steps/stations/classes-hero, facilities) so the label is automatic | Followed in the current tree; re-audit whenever a new media path is added | [IMG] |
| Photos of a finished gym must not appear unlabelled while BaseCamp is unbuilt | Followed: the social gallery now uses labelled generated images or concept renders | [BENCH2], [CONTENT] gallery |
| Real photos (no label) only from the actual site, dated | Wish: none exist yet | [GOV27] Step 2 |
| Facility walkthrough video/poster is labelled "Concept render"; the home hero is labelled "Illustrative footage · source unverified" | Public labelling resolved; the home-video source record remains **[TO CONFIRM]** | [IMG], `basecamp_FE/src/components/home/HomeHeroMedia.tsx` |
| Class station/step/classes-hero provenance | Public labelling resolved by treating them as AI illustrations until an owner supplies provenance | [IMG], [GOV27] page 3 |

## 4. Privacy and consumer law (Philippines)

| Item | State | Source |
|---|---|---|
| Data Privacy Act (RA 10173): privacy policy and terms | Drafted; legal review pending; draft notice shown | [GOV27], [PROG] |
| Consent before analytics | Built (consent banner ready; Analytics ID not added) | [PROG] |
| Download or delete my data | Built | [GOV27] |
| 18+ confirmation on forms | Built | [PRIV], [TERMS] |
| Privacy officer | **Not named** | [GOV27] "Then needed" item 3 |
| Operator legal name | "legal name of the operating entity or office, to be confirmed" | [PRIV] |
| NPC registration number | "if required, to be confirmed" | [PRIV] |
| Retention periods | "to be confirmed" | [PRIV] |
| Booking window and checkout hold | 14 days and 15 minutes; published from the values enforced in code | `basecamp_FE/src/app/membership/policies/page.tsx`, [TERMS] |
| Eligible-class cancellation | Free account cancellation until 12 hours before start; online-paid refund handled to the original method; late refunds/credits are not automatic | `basecamp_FE/src/app/membership/policies/page.tsx`, [TERMS] |
| No-show, membership freeze, other refunds and under-18 participation | Still **to be confirmed before launch** | `basecamp_FE/src/app/membership/policies/page.tsx`, [TERMS], [CONTENT] pricing.faq |

Wording rule: never say BaseCamp is "fully compliant", "registered with the NPC" or "certified" until the item above is closed.

## 5. Certifications and affiliations

| Held | Evidence |
|---|---|
| None | No certificate, licence, affiliation or award appears in any source |

| Not held (never claim) |
|---|
| HYROX official training club, affiliate or partner status |
| CrossFit affiliation |
| Licensed medical or physiotherapy clinic (massage and physio are "partner-based initially", no partner named) |
| Accommodation or transport partnership beyond naming Villa Del Rey as partner stay and shuttle (approved 2 Dec, R4): no exclusivity, no endorsement |
| Government endorsement wording ("the Governor's gym", "provincial facility") — the province's public role is **[TO CONFIRM]** |
| Awards (the briefings mention an Awwwards entry only as a future step) |

## 6. Who signs off what

| Item | Who | Status | Source |
|---|---|---|---|
| Existing Step 2 price list and founding offer | Owner | **Approved 2026-12-02**: published list; Php 3,150 for the first six paid months, 30% off Php 4,500, cap 100, no lifetime rate | R1–R2 |
| Website launch and Filipino draft going live | The Governor | Awaiting approval | [GOV27] "For your approval" |
| Privacy policy and terms | A lawyer, then the named privacy officer | Pending | [GOV27], [PROG] |
| Filipino copy | A native Filipino speaker | Pending | [GOV27] |
| Medical disclaimer (both languages) | Same legal review as the English | Pending | `basecamp_FE/src/i18n/fil/GLOSSARY.md` item 10 |
| Any new health, trademark or partner claim | Owner, then legal | **PROPOSED** process | This file |

## 6.1 Accessibility and estimates (4 Dec 2026)

- **Accessibility:** internally it is accurate to say "every page passes an automated WCAG 2.1 AA scan" (`basecamp_FE/scripts/check-a11y.mjs`). In public copy do not say "fully accessible", "WCAG certified" or "WCAG compliant": there has been no manual audit and no test with screen-reader users. Status: **owner call** if a public accessibility statement is wanted.
- **Trip costs and drive times** on /visit/getting-here are **Estimates** from the public sources listed on the page (dated 4 Dec 2026); repeat them with "about" and the source, never as a BaseCamp price.

## 7. Checklist before anything goes public

1. Does it name HYROX or CrossFit? Then it says "-style" and claims no status.
2. Does it mention a planned item? Then "Planned" (or "Phase 2") is on the same card or sentence.
3. Does it mention hyperbaric, cryotherapy or NAD+? Then the medical disclaimer is next to it.
4. Does it show a price? Then it reproduces the exact owner-approved published amount, currency, unit, inclusion and availability; it does not imply a planned service is operating.
5. Does it show an image that is not a real, dated photo of the site? Then it carries the label.
6. Does it name a business (stay, transport, therapist, sponsor)? Then the owner has confirmed the name may be used and nothing implies endorsement.
7. Does it promise an outcome, a date, hours, a coach or a member count? Then stop: none exist yet.
8. Does it name a never-print brand (list in `00-README.md`)? Then remove it.

## Change log

- **2026-12-04:** Added accessibility wording (automated scan only; the public phrases to avoid are in section 6.1) and the rule that trip costs and drive times are sourced Estimates.

- **2026-12-02:** Recorded owner approval of the exact existing price list and six-paid-month founding offer; separated that commercial approval from website/legal/Filipino sign-off.
- **2026-12-02:** Reconciled the current working tree: medical outcome wording removed; planned recovery and price disclaimers implemented; media labels cover gallery, stations/steps, classes hero, facility video and unverified home footage; core booking/cancellation numbers published while remaining operating and legal facts stay TBC.
